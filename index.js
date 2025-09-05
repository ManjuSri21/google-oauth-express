//Install command in cmd prmpt  : npm install passport passport-google-oauth20 express express-session dotenv

//Load Environment variables from .env
require("dotenv").config();

//Import express 
const express = require("express");

//Import passport for Authentication
const passport = require("passport");

//Import session from express session
const session = require("express-session");

//Import passport-google-oauth20
var GoogleStrategy = require("passport-google-oauth20").Strategy;

//Create an express application
const app = express();

app.use(session({
    secret : "secret",
    resave : false,
    saveUninitialized : true
}));

//Initialize Passport
app.use(passport.initialize());

//Tell passport to use the session
app.use(passport.session());

//Code from passport-google-oauth20 website - Configure Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:4000/auth/google/callback"
  },
  (accessToken, refreshToken, profile, done) => {
      return done(null, profile);
    })
);
//

passport.serializeUser((user,done) => done(null,user)); //serializeUser = save user to session
passport.deserializeUser((user,done) => done(null,user)); //deserializeUser = read the user from session

app.get("/", (req,res) => {
    res.send("<a href = '/auth/google'> Login with Google </a>");
});

//Code from passport-google-oauth20 website - Authenticate Requests
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  function(req, res) {
    res.redirect('/profile');     // Successful authentication, redirect home.
  });
//

app.get("/profile", (req,res) => {
    res.send(`Welcome ${req.user.displayName}`);
    // const name = req.user.displayName;
    // const email = req.user.emails[0].value;
    // res.send(`Welcome  ${req.user.name} , your email is ${email}`);  
});

app.get("/logout", (req,res) => {
    req.logout(() => {res.redirect("/")});
});

//Start the server
app.listen(4000, () => {
    console.log("Server is listening to the port 4000...")
});