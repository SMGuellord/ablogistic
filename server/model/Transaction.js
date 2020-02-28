const mongoose = require('mongoose');


const Transaction = mongoose.Schema({
    expediteur: {
        type: String,
        required:[true, `Le nom de l'expediteur est obligatoire`] 
    },
    bénéficier: {
        type: String,
        required: [true, "Le nom du bénéficier est obligatoire"]
    },
    montant: {
        type: Number,
        required: [true, "Le montant à envoyer est obligatoire"]
    },
    devise: {
        type: String,
        required: [true, "Selectionnez la devise"]
    },
    provenance: {
        type: String,
        required: [true, "La provenance est obligatoire"]
    },
    destination: {
        type: String,
        required: [true, "La destination est obligatoire"]
    },
    code:{
        type: String,
        required: [true, `Le code d'envoi est requis`]
    },
    pourcentage: {
        type: Number,
        required: [true, "Le pourcentage est requis"]
    },
    numero_tel_exp: {
        type: String,
        required: [true, `Le numero de telephone de l'expediteur est obligatoire`]
    },
    numero_tel_benef: {
        type: String,
        required: [true, "Le number de telephone du bénéficier est obligatoire"]
    },
    agent_initiateur:{
        type: String,
        required: [true, `Identifiant de l'agent est requis`]
    },
    date_ouverture:{
        type: Date,
        default: Date.now
    },
    agent_livreur:{
        type: String,
        default: null
    },
    date_fermeture:{
        type: Date,
        default: null
    },
    status:{
        type:String,
        default: 'non'
    }

});

module.exports = mongoose.model('Transaction', Transaction);