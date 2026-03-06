// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
import express from "express"
import fs from "fs/promises"

const app = express()
const port = 3000;
// receive and respond json data in this server
app.use(express.json())
// listen from port 3000 and run this function
app.listen(port, () => {
    console.log(`My server is listening on port: ${port}` )
})
// ---------------------------------
// Helper Functions
// ---------------------------------
// create an instance of express module so that we can use all methods

// ---------------------------------
// Our very first API Endpoints
// ---------------------------------
// app.get() is GET method that takes in 2 parameters:
// 1. The endpoint, which defines URL path server should listen to 
// the / is endpoint, like home
// 2. The callback function, what we do when we receive a request at this endpoint
app.get("/", (req, res) => {
    // every request needs a response back
    // res.send() method sends back a string as a response
    res.send("Hello World!")
})
app.get("/say-good-morning", (req, res) => {
    res.send("Good morning!")
})
app.get("/get-user/:userName", (req, res) => {
    const userName = req.params.userName
    res.send(`Hello, ${userName}`)
})
app.get("/order-tacos/:protein/:numTacos", (req, res) => {
    const protein = req.params.protein
    const numTacos = req.params.numTacos
    res.send(`Thank you for you order! You ordered ${numTacos} ${protein} tacos.`)
})
// --------------------------------
// 🚀 LEVEL 1 CHALLENGES 
// --------------------------------

// 1. 🏆 Add a /goodbye endpoint that responds with "Goodbye, see you later!"
app.get("/goodbye", (req, res) => {
    res.send("Goodbye, see you later!")})
// // 2. 🏆 Add a /happy-birthday endpoint that responds with "Happy birthday!!!"
app.get("/happy-birthday", (req, res) => {
    res.send("Happy Birthday!!!")
})
// --------------------------------
// 🚀 LEVEL 2 CHALLENGES — ADDING DYNAMIC PARAMETERS
// --------------------------------

// 1. 🏆 Add a /happy-birthday/:name endpoint says "Happy birthday, [name]!!!"
app.get("/happy-birthday/:name", (req, res) => {
    const name = req.params.name
    res.send(`Happy Birthday, ${name}!!!`)
})
// 2. 🏆 Add a /say-hello/:name/:language endpoint that says hello in multiple languages. Examples:
//      - If language = "English", respond with "Hello, [name]!"
//      - If language = "Spanish", respond with "Hola, [name]!"
//      - If language = "Vietnamese", respond with "Xin chao, [name]!"
//      - If language = "Turkish", respond with "Merhaba, [name]!"
//      - Add as many languages as you want! 
//      - Otherwise, respond with "Language not supported."" 
app.get("/say-hello/:name/:language", (req, res) => {
    const name = req.params.name
    const language = req.params.language
    if (language === "English") {
        res.send(`Hello, ${name}`)
    } else if (language === "Spanish") {
        res.send(`Hola, ${name}`)
    } else if (language === "Vietnamese") {
        res.send(`Xin Chao, ${name}`)
    } else if (language === "Turkish") {
        res.send(`Merhaba, ${name}`)
    } else if (language === "French") {
        res.send(`Bonjour, ${name}`)
    } else if (language === "Chinese") {
        res.send(`Ni Hao, ${name}`)
    } else {
        res.send("Language not supported.")
    }
})
// --------------------------------
// 🚀 LEVEL 3 CHALLENGES — EVEN MORE DYNAMIC PARAMETERS
// --------------------------------

// 1. 🏆 Add a   endpoint that calculates a dog's age in dog years. Refer to your dogAgeCalculator.js file. 
app.get("/calculate-dog-years/:dogName/:humanYears", (req, res) => {
    const dogName = req.params.dogName
    const humanYears = req.params.humanYears
    let dogAge;
    if (humanYears === 1) {
        dogAge = 15
    } else if (humanYears === 2) {
        dogAge = 15 + 9
    } else if (humanYears > 2) {
// if humanAge is greater than 2, first humanAge - 2, then * 5, + 24
        dogAge = 24 + 5 * (humanYears - 2)
    } 
    res.send(`Your dog, ${dogName}, is ${dogAge} years old,
but that's ${humanYears} years old in dog years!`);
})
// 2. 🏆 Add a /calculate-tip/:bill/:tipPercentage/:numGuests endpoint that calculates the amount each guests owes. Refer to your tipCalculator.js file. 
// --------------------------------
// LEVEL 4 CHALLENGES — USING THE FILE SYSTEM MODULE
// --------------------------------

// 1. 🏆 Add a /get-birthstone/:month endpoint that tells the user the birthstone for the inputted month using the fs module. Use the birthstones-data.json file in this folder.

// 2. 🏆 Add a /get-all-pizza-orders endpoint that responds with the array of pizza orders. Use the pizza-orders-data.json file in this folder.

// 3. 🏆 Add a /get-one-pizza-order/:index endpoint that responds with the specified pizza order. 

// --------------------------------
// 🚀 LEVEL 5 CHALLENGES — USING THIRD-PARTY MODULES
// --------------------------------

// 1. 🏆 Add a /is-leap-year/:year endpoint that responds with whether the specified year is a leap year. Use the moment third-party node module and refer to your leap-year.js file.

// 2. 🏆 Add a /get-signs/:month/:day/:year endpoint that responds with the user's astrological and zodiac signs based on their inputted birthday. Use the horoscope third-party node module and refer to your sign-finder.js file.

