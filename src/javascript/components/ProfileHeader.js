import LoginService from '../services/LoginService.js'

// A component class that manages rendering the profile header based on login state.
// This allows us to dynamically update the profile header based on the user's login state.
export default class ProfileHeader {

    constructor(loginService) {
        this.loginService = loginService;
    }

    // This method renders the profile header inside the given container.
    // It also sets up a listener to update the header whenever the login state changes.
    async render(container){
        console.log("Rendering profile header...");
        this.container = container;

        // Register a listener to update the profile header whenever the login state changes.
        this.loginService.addListener(() => {
            this.update();
        });

        this.update();
    }

    // This method updates the profile header based on the current login state.
    update() {
        console.log("Updating profile...");
        
        const isLoggedIn = this.loginService.isLoggedIn();

        this.container.innerHTML = "";

        if (isLoggedIn) {
            const user = this.loginService.getUser();
            const profileName = document.createElement("span");
            const logoutButton = document.createElement("button");
            
            profileName.textContent = user.name;
            logoutButton.textContent = "Logout";

            logoutButton.addEventListener("click", async () => {
                await this.loginService.logout();
            })

            this.container.appendChild(profileName);
            this.container.appendChild(logoutButton);
        } else {
            const loginButton = document.createElement("button");
            const registerButton = document.createElement("button");

            loginButton.textContent = "Login";
            registerButton.textContent = "Register";

            loginButton.addEventListener("click", async () => {
                location.href = "Login.html";
            })
            
            registerButton.addEventListener("click", async () => {
                location.href = "Register.html";
            })
            
            this.container.appendChild(loginButton);
            this.container.appendChild(registerButton);
        }
    }
}