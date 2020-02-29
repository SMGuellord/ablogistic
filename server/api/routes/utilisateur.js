//Requiring necessary packages.
const express = require('express');
const utilRouter = express.Router()
const jwt = require('jsonwebtoken');
const Utilisateur = require('../../model/Utilisateur');
const HelperClass = require('../../helper/HelperClass');
require('dotenv/config');
const bcrypt = require('bcrypt');

const app = express();
const refreshTokens = [];

//Retrieve all users from the database.
utilRouter.get('/', HelperClass.verifyAuthJwt, async(req, res)=>{
    try {
        /*The find function will return all the users found in
        the database*/
        const utilisateurs = await Utilisateur.find();
        /*Return users as a json object*/
        res.json(utilisateurs);
    } catch (err) {
        /*Returns error as json object if any */
        res.json(
            {
                message: err
            }
        );
    }
});

//Retrieve a specific user by email and password
utilRouter.get('/login', async(req, res)=>{
    try {
        //Read username and password from the request body
        const { email, mots_de_passe } = req.body;
        /*FindOne only returns the user of that meet the criteria 
        specified in this case only the user with the specified 
        email since email is unique in the database*/
        const utilisateur = await Utilisateur.findOne({email});

        //Check if the user has been found into the database.
        if(utilisateur){

             //Retrieving the hashed password for the specified user
            const hash = utilisateur.mots_de_passe;

            /*compare the user's input password against the hash saved 
            in the database.*/
            bcrypt.compare(mots_de_passe, hash)
            .then(result =>{
                if(result){

                    const user = {
                        _id: utilisateur._id,
                        nom: utilisateur.nom,
                        postnom: utilisateur.postnom,
                        email: utilisateur.email,
                        numero_tel: utilisateur.numero_tel,
                        role: utilisateur.role,
                        date_de_creation: utilisateur.date_de_creation
                    }

                    /*Generating the token for the user. This token will
                    be used to give the user access to different routes
                    on the system*/
                    const token = generateSignedToken(user, process.env.SECRET, {expiresIn: process.env.TOKEN_EXPIRATION_TIME});

                    /*Generating a refresh token that will replace the existing one
                    to prevent permant account hijack*/
                    const refreshtoken = generateSignedToken(user, process.env.REFRESH_SECRET);

                    //Saving the refresh token into the refreshTokens array
                    refreshTokens.push(refreshtoken);

                     /* return back the token as a json object if the
                     user has been found*/
                    res.json(
                        {
                            token,
                            refreshtoken
                        }
                    );
                }else{
                    /*Wrong input have been provided so the user is prompt
                    with the below message*/
                    res.json(
                        {
                            message: 'Identifiant incorrect!'
                        }
                    );
                } 
            });
        }else{
            /*Wrong input have been provided so the user is prompt
            with the below message*/
            res.json(
                {
                    message: 'Identifiant incorrect!'
                }
            );
        }
    } catch (err) {
        /*For any other error that may arise this block will send it 
        back as a json object*/
        res.json(
            {
                message: err
            }
        );
    }
});

//Helper function to generate a signed token
const generateSignedToken = (user, secret, expirationTime) =>{
    if(expirationTime != null ){
        return jwt.sign(user, secret, expirationTime);
    }else{
        return jwt.sign(user, secret);
    }
}

//Generating a refresh token
app.post('/token', (req, res) => {
    const {currentToken} = req.body;
    console.log('Inside refresh token');
    if(!currentToken){
        return res.sendStatus(401);
    }else if(!refreshTokens.includes(currentToken)){
        return res.sendStatus(403);
    }

    jwt.verify(currentToken, process.env.REFRESH_SECRET, (err, user) => {
        if(err){
            return res.sendStatus(403);
        }
    });

    const token = generateSignedToken(
        {
            _id: utilisateur._id,
            nom: utilisateur.nom,
            postnom: utilisateur.postnom,
            email: utilisateur.email,
            numero_tel: utilisateur.numero_tel,
            role: utilisateur.role,
            date_de_creation: utilisateur.date_de_creation
        }, process.env.SECRET, {expiresIn: process.env.TOKEN_EXPIRATION_TIME});

    res.json({token });  
});

//User logout
utilRouter.post('/logout', (req, res) => {
    const {token} = req.body;
    /*This ligne will filter out the current token from the
    refreshTokens array*/
    refreshTokens = refreshTokens.filter(t => token !== t);
    res.send(
        {
            message: 'Deconnecté avec succés' 
        }
    );
});

//Updating a user
utilRouter.patch('/:userID', HelperClass.verifyAuthJwt, async (req, res)=>{
    try {
        /*Upating the user with the specified userID.
        since all the field will be displayed to the user for updating
        the values that will be in the field will replace the one stored
        in the database. The is what the $set command will do*/
        const updateUser = await Utilisateur.updateOne(
            {
                _id: req.params.userID
            },
            {
                $set:{
                    nom: req.body.nom,
                    postnom: req.body.postnom,
                    email: req.body.email,
                    numero_tel: req.body.numero_tel,
                    role: req.body.role
                }
            }
        );
        res.status(201).json(updateUser);
    } catch (error) {
        //Return back an error message if any
        res.json(
            {
                message: `Error survenue, l'utilisateur n'a pas pu étre modifié!`
            }
        );
    }
});

//Changing the user's password
utilRouter.patch('/password/:userID', HelperClass.verifyAuthJwt, async (req, res) =>{
    //Getting the new password from the request's body
    const newPassword = req.body.mots_de_passe;
    console.log(`new password ${newPassword}`);
    //Hashing the new password before saving it into the database
    const newHashedPassword = HelperClass.hashPassword(newPassword);
    console.log(`new hashed password ${newHashedPassword}`);
    try {
        /*Finding the user to be updated
        then updating the user's password in the set block*/
        const user = await Utilisateur.updateOne(
            {
                _id: req.params.userID
            },
            {
                $set:{
                    mots_de_passe: newHashedPassword
                }
            }
        );
        res.status(201).json(user);
        // //Check if the operation was successful
        // if(user){
        //     /*Return back the message as a json object to specify that
        //     the password was successfully changed */
        //     res.status(201).json({message: 'Le mots de passe a étè changé avec succès!'});
        // }else{
        //     //Return back a message to tell the user the password could not be changed
        //     res.json({message: `Erreur survenue, le mots de passe n'a pas pu étre modifié!`});
        // }
    } catch (error) {
        /*For any other error that may arise this block will send it 
        back as a json object*/
        res.json(
            {
                message: error
            }
        );
    }
});

//Deleting a user
utilRouter.delete('/:userID', HelperClass.verifyAuthJwt, async (req, res)=>{
    try {
        const { role } = req.user;
        if( role !== 'admin'){
            return res.sendStatus(403);
        }

        /*deleting the user with the specified userID.*/
        const delUser = await Utilisateur.deleteOne(
            {
                _id: req.params.userID
            }
        );
        res.status(201).json(delUser);
    } catch (error) {
        //Return back an error message if any
        res.json(
            {
                message: `Erreur survenue, l'utilisateur n'a pas pu étre supprimé!`
            }
        );
    }

});

//creating a user
utilRouter.post('/', HelperClass.verifyAuthJwt, async(req, res)=>{
    //Hash the password
    const pass = HelperClass.hashPassword(req.body.mots_de_passe);

    /*Creating a new user. NB!!! The other field that are not specified
    here will such as user role and creating date will be generated
    automatically but the system*/
    const utilisateur = new Utilisateur({
        nom: req.body.nom,
        postnom: req.body.postnom,
        email: req.body.email,
        numero_tel: req.body.numero_tel,
        mots_de_passe: pass
    });
    try {
        //Saving the user to the database.
        const savedUser = await utilisateur.save();

        //Check if the user has been saved successfully.
        if(savedUser){
            /*Return a json object specifying the the user has been
            successfully saved with a 200 sucess status */
            res.status(201).json(
                {
                    message: 'Utilisateur ajouté avec succès!'
                }
            );
        } else{
            res.json(
                {
                    message: `Oops; l'operation n'a pas étè éffectuée`
                }
            );
        }
    } catch (err) {
        /*For any other error that may arise this block will send it 
        back as a json object*/
        res.json({message: err});
    }
});

module.exports = utilRouter;