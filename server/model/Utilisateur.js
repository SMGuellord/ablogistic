const mongoose = require('mongoose');



const Utilisateur = mongoose.Schema({

    nom: {
        type: String,
        required: [true, `Le nom de l'utilisateur est obligatoire`]
    },
    postnom: {
        type: String,
        required: [true, `Le postnom de l'utilisateur est obligatoire`]
    },
    email:{
        type: String,
        required: [true, `L'address email de l'utilisateur est obligatoire`],
        unique: [true, `L'address email entrée existe déJà`]
    },
    numero_tel:{
        type: String,
        required: [true, `Le numero de l'utilisateur de l'utilisateur est obligatoire`]
    },
    mots_de_passe:{
        type: String,
        required: [true, `Le mots de passe de l'utilisateur est obligatoire`]
    },
    role: {
        type:String,
        default: 'agent'
    },
    date_de_creation:{
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Utilisateur', Utilisateur);
 
