// A type to keep details about the transport the child is using.
// This allows for packaging information in a type so we can use in the dahsboard, etc.
// Also helpful for decoding backend data when we recieve it.

export default class Vehicle {
    constructor(make, model, registrationNumber) {
        this.make = make;
        this.model = model;
        this.registrationNumber = registrationNumber;
    }

    // You can have other properties associated to vehicle
}