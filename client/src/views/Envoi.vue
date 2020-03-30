<template>
  <div class="envoi mx-10 justify-center">
    <h1 class="grey--text">Envoi</h1>

    <v-row
      align="alignment"
      justify="center"
      >
      <v-col cols="6">
        <template>
          <form>
            <v-text-field
              v-model="nomExpediteur"
              :error-messages="nomExpediteurErrors"
              label="Expediteur"
              single-line
              outlined
              required
              @input="$v.nomExpediteur.$touch()"
              @blur="$v.nomExpediteur.$touch()"
            ></v-text-field>
            <v-text-field
              v-model="nomBénéficier"
              :error-messages="nomBénéficierErrors"
              label="Bénéficier"
              single-line
              outlined
              required
              @input="$v.nomBénéficier.$touch()"
              @blur="$v.nomBénéficier.$touch()"
            ></v-text-field>
            <v-text-field
              v-model="montant"
              :error-messages="montantErrors"
              label="Montant"
              single-line
              outlined
              required
              @input="$v.montant.$touch()"
              @blur="$v.montant.$touch()"
            ></v-text-field>
            <v-select
              v-model="deviseSelect"
              :items="devise"
              :error-messages="deviseSelectErrors"
              label="Devise"
              single-line
              outlined
              required
              @change="$v.deviseSelect.$touch()"
              @blur="$v.deviseSelect.$touch()"
            ></v-select>

            <v-select
              v-model="destinationSelect"
              :items="Destination"
              :error-messages="destinationSelectErrors"
              label="Destination"
              single-line
              outlined
              required
              @change="$v.destinationSelect.$touch()"
              @blur="$v.destinationSelect.$touch()"
            ></v-select>

            <v-select
              v-model="provenanceSelect"
              :items="Provenance"
              :error-messages="provenanceSelectErrors"
              label="Provenance"
              single-line
              outlined
              required
              @change="$v.provenanceSelect.$touch()"
              @blur="$v.provenanceSelect.$touch()"
            ></v-select>

            <v-text-field
              v-model="code"
              :error-messages="codeErrors"
              label="Code"
              single-line
              outlined
              required
              @input="$v.code.$touch()"
              @blur="$v.code.$touch()"
            ></v-text-field>

            <v-text-field
              v-model="intérêt"
              :error-messages="intérêtErrors"
              label="Intérêt"
              single-line
              outlined
              required
              @input="$v.intérêt.$touch()"
              @blur="$v.intérêt.$touch()"
            ></v-text-field>

            <v-btn class="mr-4 primary" @click="submit">Confirmer Le Transfert</v-btn>
            <v-btn class="text-danger" @click="clear">Annuler</v-btn>
          </form>
        </template>
      </v-col>
    </v-row>
    
  </div>
</template>

<script>
  import { validationMixin } from 'vuelidate'
  import { required, maxLength, email } from 'vuelidate/lib/validators'

  export default {
    mixins: [validationMixin],

    validations: {
      name: { required, maxLength: maxLength(10) },
      email: { required, email },
      select: { required },

      nomExpediteur:{required},
      nomBénéficier: {required},
      montant: {required},
      deviseSelect: {required},
      destinationSelect: {required},
      provenanceSelect: {required},
      code: {required},
      intérêt: {required},
      devise: {required}
    },

    data: () => ({
      nomExpediteur: '',
      nomBénéficier: '',
      montant: '',
      deviseSelect: null,
      destinationSelect: null,
      provenanceSelect: null,
      code: '',
      intérêt: '',
      devise: [
        'Dollars',
        'Rands',
        'Franc',
      ],
    }),

    computed: {

      nomExpediteurErrors(){
        const errors = []
        if (!this.$v.nomExpediteur.$dirty) return errors
        !this.$v.nomExpediteur.required && errors.push('La devise est requise')
        return errors
      },
       destinationSelectErrors () {
        const errors = []
        if (!this.$v.destinationSelect.$dirty) return errors
        !this.$v.destinationSelect.required && errors.push('La destination est requise')
        return errors
      },
      provenanceSelectErrors () {
        const errors = []
        if (!this.$v.provenanceSelect.$dirty) return errors
        !this.$v.provenanceSelect.required && errors.push('La provenance est requise')
        return errors
      },
      nomBénéficierErrors () {
        const errors = []
        if (!this.$v.nomBénéficier.$dirty) return errors
        !this.$v.nomBénéficier.required && errors.push(`L'intérêt à payer est requis.`)
        return errors
      },

      deviseSelectErrors () {
        const errors = []
        if (!this.$v.deviseSelect.$dirty) return errors
        !this.$v.deviseSelect.required && errors.push('La devise est requise')
        return errors
      },
      intérêtErrors () {
        const errors = []
        if (!this.$v.intérêt.$dirty) return errors
        !this.$v.intérêt.required && errors.push(`L'intérêt à payer est requis.`)
        return errors
      },

      montantErrors(){
        const errors = []
        if (!this.$v.montant.$dirty) return errors
        !this.$v.montant.required && errors.push('Le montant est requis ')
        return errors
      },

       codeErrors(){
        const errors = []
        if (!this.$v.code.$dirty) return errors
        !this.$v.code.required && errors.push('Le code est requis ')
        return errors
      },
    },

    methods: {
      submit () {
        this.$v.$touch()
      },
      clear () {
        this.$v.$reset()
        this.nomExpediteur= ''
        this.nomBénéficier= ''
        this.montant= ''
        this.deviseSelect= null
        this.destinationSelect= null
        this.provenanceSelect= null
        this.code= ''
        this.intérêt= ''
      },
    },
  }
</script>
