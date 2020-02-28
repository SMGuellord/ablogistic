//Requiring necessary packages
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv/config');

//Instantiating the app variable to obtain express objects
const app = express();

//Instantiating the PORT on which the app will be listenning to.
const PORT = process.env.PORT || 5000;


//bodyParser is used to convert the http request's body into json objects
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

//Require dependencies for our routes
const utilisateurRouter = require('./api/routes/utilisateur');
const transactionRouter = require('./api/routes/transaction');

// Registering necessary middleware.
app.use('/utilisateur', utilisateurRouter);
app.use('/transaction', transactionRouter);

//Connecting to the remote database with some specified options.
mongoose.connect(process.env.DB_CONNECTION, 
    {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        useCreateIndex: true
    },
    async(err)=>{
        if(err){
            /*Return an error message if the connection was not
            establised successfully*/
            console.error(
                {
                    message: `Erreur survenue, l'application n'a pas pu se connecter à la base des données: \n ${err}`
                }
            );
        }else{
            console.log(
                {
                    message: 'Application connectée à la base des données'
                }
            );
        }
    });


//Registering the server on the specified port number.
app.listen(PORT, () =>{
    console.log(
        {
            message: `App running on port ${PORT}`
        }
    );
});