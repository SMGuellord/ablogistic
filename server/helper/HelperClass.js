const bcrypt = require('bcrypt');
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
}

module.exports = HelperClass;