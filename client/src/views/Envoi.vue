<template>
  <div class="envoi mx-10">
    <h1>Envoi</h1>

    <v-row
      align="alignment"
      :justify="justify"
      >
      <v-col cols="6">
        <template>
          <form>
            <v-text-field
              v-model="nomExpediteur"
              :error-messages="nomExpediteurErrors"
              label="Expediteur"
              required
              @input="$v.nomExpediteur.$touch()"
              @blur="$v.nomExpediteur.$touch()"
            ></v-text-field>
            <v-text-field
              v-model="nomBénéficier"
              :error-messages="BénéficierErrors"
              label="Bénéficier"
              required
              @input="$v.nomBénéficier.$touch()"
              @blur="$v.nomBénéficier.$touch()"
            ></v-text-field>
            <v-text-field
              v-model="montant"
              :error-messages="montantErrors"
              label="Montant"
              required
              @input="$v.montant.$touch()"
              @blur="$v.montant.$touch()"
            ></v-text-field>
            <v-select
              v-model="deviseSelect"
              :items="devise"
              :error-messages="deviseSelectErrors"
              label="Devise"
              required
              @change="$v.deviseSelect.$touch()"
              @blur="$v.deviseSelect.$touch()"
            ></v-select>

            <v-select
              v-model="destinationSelect"
              :items="Destination"
              :error-messages="destinationSelectErrors"
              label="Destination"
              required
              @change="$v.destinationSelect.$touch()"
              @blur="$v.destinationSelect.$touch()"
            ></v-select>

            <v-select
              v-model="provenanceSelect"
              :items="Provenance"
              :error-messages="provenanceSelectErrors"
              label="Devise"
              required
              @change="$v.provenanceSelect.$touch()"
              @blur="$v.provenanceSelect.$touch()"
            ></v-select>

            <v-text-field
              v-model="code"
              :error-messages="codeErrors"
              label="Code"
              required
              @input="$v.code.$touch()"
              @blur="$v.code.$touch()"
            ></v-text-field>

            <v-text-field
              v-model="intérêt"
              :error-messages="intérêtErrors"
              label="Intérêt"
              required
              @input="$v.intérêt.$touch()"
              @blur="$v.intérêt.$touch()"
            ></v-text-field>

            <v-btn class="mr-4 primary" @click="submit">Confirmer Le Transfert</v-btn>
            <v-btn class="danger" @click="clear">Annuler</v-btn>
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
    },

    data: () => ({
      name: '',
      email: '',
      select: null,
      items: [
        'Dollars',
        'Rands',
        'Franc',
      ],
      checkbox: false,
    }),

    computed: {
      checkboxErrors () {
        const errors = []
        if (!this.$v.checkbox.$dirty) return errors
        !this.$v.checkbox.checked && errors.push('You must agree to continue!')
        return errors
      },
      selectErrors () {
        const errors = []
        if (!this.$v.select.$dirty) return errors
        !this.$v.select.required && errors.push('Item is required')
        return errors
      },
      nameErrors () {
        const errors = []
        if (!this.$v.name.$dirty) return errors
        !this.$v.name.maxLength && errors.push('Name must be at most 10 characters long')
        !this.$v.name.required && errors.push('Name is required.')
        return errors
      },
      emailErrors () {
        const errors = []
        if (!this.$v.email.$dirty) return errors
        !this.$v.email.email && errors.push('Must be valid e-mail')
        !this.$v.email.required && errors.push('E-mail is required')
        return errors
      },
    },

    methods: {
      submit () {
        this.$v.$touch()
      },
      clear () {
        this.$v.$reset()
        this.name = ''
        this.email = ''
        this.select = null
        this.checkbox = false
      },
    },
  }
</script>
