// Services
import LoginService from '../services/LoginService.js'

// Components
import ProfileHeader from '../components/ProfileHeader.js'

// import Router from 'Router.js'

export default class Main {
    constructor() {
        this.loginService = new LoginService()
        
        this.profileHeader = new ProfileHeader(this.loginService)
        
        // this.router = new Router()
    }

    async start() {
        // Here we can create the webpage on command (when needed).
        // async means asynchronous.
        // This will become useful later

        this.profileHeader.render(
            document.getElementById("profileHeader")
        )
    }
}