import User from '../models/User.js'

// Services handle the 'actions' we want an application to make.
// Here we have a service to handle all "login" related functionality.
// This could be: authenticating, fetching user profile, or logging out, etc.
// It's simply a middle man responsible for handling logic specific to Login

export default class LoginService {

    constructor() {
        this.user = null;
        this.listeners = [];
    }

    // This handles login (checking credentials, etc.)
    login() {
        console.log("Login was pressed...");
        this.user = new User("John");
        this.notify();
    }

    // This clears the stored user data on logout.
    // On logout, we no longer need the user data.
    logout() {
        console.log("Logout was pressed...");
        this.user = null;
        this.notify();
    }

    // This fetches user data (you can use this after authentication completes)
    getUser() {
        return this.user;
    }

    // This checks if user is logged in (handy for rendering ui elements, etc.)
    isLoggedIn() {
        return this.user !== null;
    }

    // This allows other parts of the application to register for login/logout events.
    addListener(callback) {
        this.listeners.push(callback);
    }

    // This allows other parts of the application to listen for login/logout events.
    notify() {
    this.listeners.forEach(callback => {
        callback(this.user);
    });
    }
}

