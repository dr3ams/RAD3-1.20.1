// kubejs/client_scripts/update_notifier_client.js

const CONFIG_PATH = 'kubejs/config/update_notifier.json'

let client_state = {
    gists_id: '',
    modpack_name: 'Modpack'
}

const FALLBACK_VERSION = '0.27' // Used only if the BCC config can't be read
const BCC_TOML_PATH = 'config/bcc-common.toml'

let cached_local_version = null

// BCC on Forge 1.20.1 stores its settings in config/bcc-common.toml (TOML, not JSON),
// under [general] -> modpackVersion. JsonIO can't parse TOML, so we use NightConfig,
// which ships with Forge.
function read_bcc_version() {
    try {
        let CommentedFileConfig = Java.loadClass('com.electronwill.nightconfig.core.file.CommentedFileConfig')
        let toml = CommentedFileConfig.of(BCC_TOML_PATH)
        toml.load()
        let v = toml.get('general.modpackVersion')
        toml.close()
        if (v != null && String(v).trim() !== '') return String(v).trim()
    } catch (e) {
        console.warn(`[UpdateNotifier] Could not read ${BCC_TOML_PATH}: ${e}`)
    }
    // Legacy JSON location, kept in case an older setup still uses it
    let bcc = JsonIO.read('config/bcc.json')
    if (bcc && bcc.modpackVersion) return String(bcc.modpackVersion)
    return null
}

function get_local_version() {
    if (cached_local_version == null) {
        let v = read_bcc_version()
        if (v == null) {
            console.warn(`[UpdateNotifier] BCC version not found, using fallback ${FALLBACK_VERSION}`)
            v = FALLBACK_VERSION
        }
        cached_local_version = v
    }
    return cached_local_version
}

// Numeric, segment-by-segment compare: '0.9' < '0.27', '1.0' == '1.0.0'.
// Returns -1, 0 or 1.
function compare_versions(a, b) {
    let pa = String(a).replace(/^[^0-9]*/, '').split(/[^0-9]+/)
    let pb = String(b).replace(/^[^0-9]*/, '').split(/[^0-9]+/)
    let len = Math.max(pa.length, pb.length)
    for (let i = 0; i < len; i++) {
        let na = parseInt(pa[i] || '0', 10) || 0
        let nb = parseInt(pb[i] || '0', 10) || 0
        if (na < nb) return -1
        if (na > nb) return 1
    }
    return 0
}

function get_config() {
    let cfg = JsonIO.read(CONFIG_PATH)
    if (!cfg) {
        cfg = {
            enabled: true,
            motd_enabled: true,
            skipped_versions: [],
            seen_motd_ids: []
        }
        JsonIO.write(CONFIG_PATH, cfg)
    }
    return cfg
}

function save_config(cfg) {
    JsonIO.write(CONFIG_PATH, cfg)
}

// ---------------------------------------------------------------------------
// Message of the day (optional "motd" field in the Gist)
//
// "motd" can be one object or an array of objects:
// {
//   "id": "winter-event-2026",          // required; each id is shown once per player
//   "type": "event",                    // info | event | warning | issue (sets the color)
//   "title": "Winter Event",            // optional
//   "lines": ["Double loot in dungeons", "Ends Dec 31"],  // or "text": "single line"
//   "url": "https://...",               // optional; adds a [More info] button
//   "url_label": "Event details",       // optional button text
//   "starts": "2026-12-15",             // optional, YYYY-MM-DD
//   "expires": "2026-12-31",            // optional, YYYY-MM-DD (last day shown)
//   "min_version": "0.27",              // optional, only for players on >= this
//   "max_version": "0.27",              // optional, only for players on <= this
//   "repeat": false                     // true = show on every login while active
// }
// ---------------------------------------------------------------------------

const MOTD_STYLES = {
    info:    { label: 'Info',        color: 'aqua' },
    event:   { label: 'Event',       color: 'lightPurple' },
    warning: { label: 'Warning',     color: 'yellow' },
    issue:   { label: 'Known issue', color: 'red' }
}
const MOTD_SEEN_LIMIT = 50

let motd_shown_this_session = {}

function today_string() {
    let d = new Date()
    let m = d.getMonth() + 1
    let day = d.getDate()
    return `${d.getFullYear()}-${m < 10 ? '0' + m : m}-${day < 10 ? '0' + day : day}`
}

function to_js_array(value) {
    if (value == null) return []
    if (Array.isArray(value)) return value
    if (typeof value === 'object' && typeof value.length === 'number') {
        let out = []
        for (let i = 0; i < value.length; i++) out.push(value[i])
        return out
    }
    return [value]
}

function motd_is_active(m, current_version) {
    if (!m || !m.id) return false
    let today = today_string()
    if (m.starts && today < String(m.starts)) return false
    if (m.expires && today > String(m.expires)) return false
    if (m.min_version && compare_versions(current_version, m.min_version) < 0) return false
    if (m.max_version && compare_versions(current_version, m.max_version) > 0) return false
    return true
}

function show_motd(data, current_version, modpack_name, cfg) {
    if (cfg.motd_enabled === false) return
    let player = Client.player
    if (!player) return

    let messages = to_js_array(data['motd'])
    if (messages.length === 0) return

    if (!cfg.seen_motd_ids) cfg.seen_motd_ids = []
    let seen = cfg.seen_motd_ids.map(x => String(x))
    let changed = false

    messages.forEach(m => {
        if (!motd_is_active(m, current_version)) return
        let id = String(m.id)
        let repeat = m.repeat === true || String(m.repeat) === 'true'

        if (motd_shown_this_session[id]) return          // never twice in one session
        if (!repeat && seen.indexOf(id) !== -1) return    // already seen in a past session

        let style = MOTD_STYLES[String(m.type || 'info')] || MOTD_STYLES.info

        player.tell(Text.of('----------------------------------------').darkGray())
        let header = Text.of('[').darkGray()
            .append(Text.of(modpack_name).gold().bold())
            .append(Text.of('] ').darkGray())
            .append(Text.of(style.label)[style.color]().bold())
        if (m.title) header = header.append(Text.of(`: ${m.title}`).white())
        player.tell(header)

        let lines = m.lines ? to_js_array(m.lines) : (m.text ? [m.text] : [])
        lines.forEach(line => player.tell(Text.of(` ${line}`).gray()))

        if (m.url) {
            let label = m.url_label ? String(m.url_label) : 'More info'
            player.tell(
                Text.of(`[${label}]`)[style.color]().bold()
                    .clickOpenUrl(String(m.url))
                    .hover(Text.of('Click to open in your browser').gray())
            )
        }
        player.tell(Text.of('----------------------------------------').darkGray())

        motd_shown_this_session[id] = true
        if (seen.indexOf(id) === -1) {
            seen.push(id)
            changed = true
        }
    })

    if (changed) {
        cfg.seen_motd_ids = seen.slice(-MOTD_SEEN_LIMIT)
        save_config(cfg)
    }
}

// 1. Sync Gist ID and Modpack Name on login
NetworkEvents.dataReceived('update_notifier_update_client_data', event => {
    if (event.data.gists_id) client_state.gists_id = event.data.gists_id
    if (event.data.modpack_name) client_state.modpack_name = event.data.modpack_name
})

// 2. Check for updates when requested by the server
NetworkEvents.dataReceived('update_notifier_check', event => {
    let cfg = get_config()
    if (!cfg.enabled && cfg.motd_enabled === false) return

    let gists_id = event.data.gists_id || client_state.gists_id
    let modpack_name = event.data.modpack_name || client_state.modpack_name
    if (!gists_id) return

    let current_version = get_local_version()

    NetJS.getGists(gists_id, result => {
        if (!result.success) {
            console.warn(`[UpdateNotifier] Failed to fetch Gist: ${result.exception}`)
            return
        }

        let data = result.parseRawToJson()

        // Message of the day runs even when update notices are disabled or skipped
        try {
            show_motd(data, current_version, modpack_name, cfg)
        } catch (e) {
            console.warn(`[UpdateNotifier] Failed to show MOTD: ${e}`)
        }

        if (!cfg.enabled) return
        let latest_version = String(data['version'])

        // Check if already skipped
        let skipped = cfg.skipped_versions || []
        for (let i = 0; i < skipped.length; i++) {
            if (String(skipped[i]) === latest_version) return
        }

        // Compare versions
        if (compare_versions(current_version, latest_version) < 0) {
            let player = Client.player
            if (!player) return

            let download_url = data['download_url'] ? String(data['download_url']) : 'https://www.curseforge.com/'
            let changelog_url = data['changelog_url'] ? String(data['changelog_url']) : download_url

            player.tell(Text.of('========================================').darkGray())
            player.tell(
                Text.of('[').darkGray()
                    .append(Text.of(modpack_name).gold().bold())
                    .append(Text.of('] ').darkGray())
                    .append(Text.of('Update ').white())
                    .append(Text.of(latest_version).green().bold())
                    .append(Text.of(` is available! (Current: ${current_version})`).gray())
            )

            // Optional brief highlights from Gist JSON
            if (data['highlights'] && Array.isArray(data['highlights'])) {
                data['highlights'].forEach(line => {
                    player.tell(Text.of(` • ${line}`).gray().italic())
                })
            }

            // Interactive action buttons
            let downloadBtn = Text.of('[Update with launcher!]')
                .aqua()
                .bold()
                .clickOpenUrl(download_url)
                .hover(Text.of('Click to open the download page').aqua())

            let changelogBtn = Text.of('[Changelog]')
                .gold()
                .bold()
                .clickOpenUrl(changelog_url)
                .hover(Text.of('Click to view the full changelog on GitHub Pages').gold())

//            let skipBtn = Text.of('[Skip Version]')
//                .gray()
//               .clickRunCommand(`/update_notifier skip ${latest_version}`)
//                .hover(Text.of(`Stop notifying about version ${latest_version}`).gray())

//            let disableBtn = Text.of('[Disable]')
//                .darkRed()
//                .clickRunCommand('/update_notifier disable')
//                .hover(Text.of('Disable all future update notifications').red())

            player.tell(
                Text.of('')
                    .append(downloadBtn)
                    .append(Text.of('  '))
                    .append(changelogBtn)
//                    .append(Text.of('  '))
//                    .append(skipBtn)
//                    .append(Text.of('  '))
//                    .append(disableBtn)
            )
            player.tell(Text.of('========================================').darkGray())
        }
    })
})

// 3. Command Packet Handlers
NetworkEvents.dataReceived('update_notifier_skip', event => {
    let ver = String(event.data.version)
    let cfg = get_config()
    if (!cfg.skipped_versions) cfg.skipped_versions = []
    let exists = false
    for (let i = 0; i < cfg.skipped_versions.length; i++) {
        if (String(cfg.skipped_versions[i]) === ver) exists = true
    }
    if (!exists) {
        cfg.skipped_versions.push(ver)
        save_config(cfg)
    }
    Client.player.tell(Text.of(`[Update Notifier] Skipped notifications for version ${ver}.`).yellow())
})

NetworkEvents.dataReceived('update_notifier_disable', event => {
    let cfg = get_config()
    cfg.enabled = false
    save_config(cfg)
    Client.player.tell(Text.of('[Update Notifier] Notifications disabled. Run /update_notifier enable to re-enable.').red())
})

NetworkEvents.dataReceived('update_notifier_enable', event => {
    let cfg = get_config()
    cfg.enabled = true
    save_config(cfg)
    Client.player.tell(Text.of('[Update Notifier] Notifications enabled!').green())
})

NetworkEvents.dataReceived('update_notifier_clean_skip_list', event => {
    let cfg = get_config()
    cfg.skipped_versions = []
    save_config(cfg)
    Client.player.tell(Text.of('[Update Notifier] Cleared skipped versions list.').green())
})