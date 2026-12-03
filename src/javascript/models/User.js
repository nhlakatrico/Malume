// Told hold the user data to be used in the website.
// Helps with decoding data from backend.
// Packages user info in one place to reference.

export default class User {
    constructor(name, email, type) {
        this.name = name;
        this.email = email;
        this.type = type;
    }

    // Property to check admin priveleges
    isAdmin() {
        console.log("isAdmin = " + (this.type === "admin"));
        return this.type === "admin";
        // = assigns a value, == checks for equality with type coercion, === checks for equality without type coercion
    }

    // User can update their email in the system
    updateEmail(email) {
        this.email = email;
        // Also trigger a backend request to update on the database too.
    }
}