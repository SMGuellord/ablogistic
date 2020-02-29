//Requiring necassary packages
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv/config');


/*Initializing the salt rounds to be used with bcrypt for 
generating the hashed password.*/
const SALT_ROUNDS = 10;

class HelperClass {
    //Helper method for hashing a password
    static hashPassword(password){
        //Generating the salt
        const salt = bcrypt.genSaltSync(SALT_ROUNDS);
        //Generating the hashed password
        const hash = bcrypt.hashSync(password, salt);
        return hash;
    }

    static verifyAuthJwt = async (req, res, next) =>{
        //Retrieve the authorization values from the header
        const authHeader = req.headers.authorization;
        //Check if the user has the necessary authorization
        if(authHeader){
            /*Split the authorization value by the space separator
            and save the value at possition 1 into the token*/
            const token = authHeader.split(' ')[1];
           await jwt.verify(token, process.env.SECRET, (err, user) =>{
                if(err){
                    /*If the user has not authorization token can not
                    be verified send back the forbidden status code*/
                    console.log(user);
                    res.sendStatus(403);
                }else{
                    req.user = user;
                    //Moving to the next middleware.
                    next();
                }
            });
        }else{
            /*The user does not have authorization. Send back the 
            unauthorized status code*/
            res.sendStatus(401);
        }
    }
}

module.exports = HelperClass;