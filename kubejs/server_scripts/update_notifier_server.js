// kubejs/server_scripts/update_notifier_server.js

let update_checking_delay = 20 * 60 // Check every 20 minutes (in seconds)

// Replace with your 32-character GitHub Gist ID (ID only, not the full URL!)
let gists_id = 'a7927555f0f76b847f888f8522f125fc'
let modpack_name = 'RAD 3'

let client_data = {
    gists_id: gists_id,
    modpack_name: modpack_name
}

function check_updates() {
    let server = Utils.server
    if (!server) return
    server.players.forEach(player => {
        check_updates_for(player)
    })
}

function check_updates_for(player) {
    player.sendData('update_notifier_check', client_data)
}

PlayerEvents.loggedIn(event => {
    let player = event.player
    player.sendData('update_notifier_update_client_data', client_data)
    Utils.server.scheduleInTicks(120, e => {
        check_updates_for(player)
    })
})

ServerEvents.loaded(event => {
    Utils.server.scheduleInTicks(update_checking_delay * 20, e => {
        check_updates()
        e.reschedule()
    })

    if (!Utils.server.isDedicated()) {
        return
    }

	let bcc = JsonIO.read('config/bcc.json')
    let version = (bcc && bcc.modpackVersion) ? String(bcc.modpackVersion) : '0.20'

    Utils.server.scheduleInTicks(120, e => {
        NetJS.getGists(gists_id, result => {
            if (result.success) {
                let json_result = result.parseRawToJson()
                let latest_version = String(json_result['version'])

                if (version !== latest_version && version < latest_version) {
                    console.log(`${modpack_name}-logging: Update of the modpack found! ${latest_version} is out. Currently running ${version}`)
                    return
                }
                console.log(`${modpack_name}-logging: Modpack version (${version}) is up to date!`)
            } else {
                console.log(`${modpack_name}-logging: Failed to check updates: ${result.exception}`)
            }
        })
    })
})
