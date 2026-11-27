# Overview

Hey bru, I've decided to highlight some of the things I did here on this page to provide some documentation to help with understanding it all. As I was working through it I began to think this may be a lot to digest at first so I decided to summarise and point out key points.

## What are the main changes?

### Project Structure:

As you build this project out you will begin to notice the code files start to grow and grow. That's why I suggested shuffling some things around to introduce you to the project structure side of things, which is very important!

Project structure helps us break down the codebase into smaller parts for easy navigating and understanding of where things. You can break your project down into parts where you can easily distinguish where you logic is. What I have done is separated the project into the following structure:

```
Index.html
Login.html
|
|-- src
|    |
|    |-- css
|    |    |
|    |    |-- stle.css
|    |
|    |-- javascript
|    |      |
|    |      |-- components
|    |      |      |
|    |      |      |-- ProfileHeader.js
|    |      |
|    |      |-- core
|    |      |    |
|    |      |    |-- Main.js
|    |      |    |
|    |      |    |-- Router.js
|    |      |
|    |      |-- models
|    |      |     |
|    |      |     |-- Child.js
|    |      |     |
|    |      |     |-- User.js
|    |      |     |
|    |      |     |-- Vehicle.js
|    |      |
|    |      |-- services
|    |      |      |
|    |      |      |-- LoginService.js
```

**What this does:**

- Creates better separation of logic (separates style code from application logic and user interface).
- Groups code together by category and purpose
- Isolates functionality so it can be easily tested/fixed or you can easily expand on a particular feature (add more login logic, etc.)

Think of it as a library. As you add more and more books you eventually need a way to organise them so you can understand where certain genres or types live.

### Addition of Code & Code Modularisation:

You will probably see I added more code as well, but you may also see the code actually contains very specific logic based on features. Let's go through them:

#### App.js, Main.js

`App.js` is the entry point of the projects javascript. We don't need to load or run all of our code we only want to do the important things when we launch the project, which is set everything up. `App.js` holds a variable called `application`, and this variable holds a single instance of the whole application.

`Main.js` **is** all of the application. It is basically the coordinator, the guy that sets everything up and coordinates particular actions needed (e.g. login, registering a child, checking notifications, etc.). We need to of course write the logic to do all of these functions but `Main.js` will be the central control base for managing all of this.

#### Code Modularisation:

What is meant by this term, is we're breaking down a large application into small blocks of functionality. Imagine like a puzzle, where each piece represents a different part or function of the logic. I've created folders within `/javascript` to help visually show this, and we can see there are a few areas of the logic separated out.

**core:** - This is the core parts of the application. Our `Main.js` (explained above), and our `Router.js` which play key central roles in the application. `Router.js` is empty now, but this will be a class that will managed navigating between pages on the website.

**components:** - This is the logic related to the specific UI components of the web page. For now I have add `ProfileHeader.js`, which manages the displaying of logout and login along with the profile of the user (give it a try, it kind of works). Any javascript that manages specific html elements on your webpage (e.g. displaying or updating elements) will go here in this folder.

**models:** - Models we briefly touched on before. These are classed responsible for **data**. If there is any data we need to encapsulate together, e.g. users data or information about a child, vehicle, we have these models that will hold them. These help with parsing request data as well and compiling it into a package we can use in the app. See how I've used `User`. I've added other models you may use in the future too.

**services:** - Like `Main.js`, services manages coordinating tasks. If you want to do a specific action, e.g. log in, the `LoginService.js` I made would be the one responsible for handling all logic involved in logging in. Think of services as staff and `Main.js` is the manager. If `Main.js` can see we need to **login**, he will speak to `LoginService.js` and tell him to handle it.

## Summary

In summary, the goal is to approach this large task bit by bit. Like if we wanted to build a house we build it brick by brick and focus on each part/room at a time. Have a read through the code I've written, I left some notes to document what each line does to help. Then when we hop on our next call you can ask any questions and I can go over anything.

All the best!