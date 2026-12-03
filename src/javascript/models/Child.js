// This may be a data model for a child since we need to maintain data for each child.
// Features in the website may use their name, id on monitoring dahsboards.
// Or when we register we can make an instance of Child to make it easier to send data to database.

export default class Child {
    constructor(name, braceletIdentifier) {
        this.name = name;
        this.braceletIdentifier = braceletIdentifier;
    }

    // Other properties a child may need to have on the website.
}