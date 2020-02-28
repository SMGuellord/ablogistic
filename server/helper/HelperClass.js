const bcrypt = require('bcrypt');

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