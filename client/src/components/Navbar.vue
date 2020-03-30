/*Navigation bar,
contains the app bar nav icon, a dropdown menu, and signout button
Author: MG Sumba*/
<template>
  <v-card>
    <!-- The app bar starts here -->
    <v-app-bar app
    height="80">
      <!-- App bar icon starts here -->
      <v-app-bar-nav-icon
      class="grey--text" 
      @click="drawer = !drawer">
      </v-app-bar-nav-icon>
      <!-- App bar icon ends here -->
      <v-toolbar-title class="text-uppercase grey--text">
        <span>AB</span>
        <span class="font-weight-light">Logistic</span>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <!-- Dropdown menu starts here -->
      <div class="text-center">
        <v-menu offset-y>
          <template v-slot:activator="{on}">
            <v-btn text
            class="grey--text"
            v-on="on">
            <v-icon left>mdi-chevron-down</v-icon>
              Menu
            </v-btn>
          </template>
          <v-list>
            <v-list-item
            v-for="(item, index) in menuItems"
            :key="index"
            router :to=item.route
            >
              <v-list-item-title
              class="grey--text">
                {{item.title}}
              </v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
      <!-- Dropdown menu ends here -->

      <!-- Sign out button starts here -->
      <v-btn text color="grey">
        <span>Déconnecter</span>
        <v-icon right>mdi-exit-to-app</v-icon>
      </v-btn>
      <!-- Sign out button ends here -->
    </v-app-bar>
  <!-- The app bar ends here -->

  <!-- Navigation drawer starts here -->
    <v-navigation-drawer v-model="drawer" app 
    class="primary">
      <v-layout column align-center>
        <v-flex class="mt-5">
          <v-avatar size="100">
            <img src="/img/icons/anime1.jpg">
          </v-avatar>
          <p class="white--text subheading mt-1">
              AbLogistic agent
          </p>
        </v-flex>
      </v-layout>
      <v-list>
        <v-list-item
        v-for="(item, index) in menuItems"
        :key="index"
        router :to=item.route
        @click="drawer = !drawer">
          <v-list-item-icon>
            <v-icon class="white--text">{{item.icon}}</v-icon>
          </v-list-item-icon>
          <v-list-item-content>
            <v-list-item-title class="white--text">
                {{item.title}}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  <!-- Navigation drawer ends here -->
  </v-card>
</template>

<script>
  export default {
    name: 'Navibar',
    components : {

    },
    data(){
      return {
        drawer: false,
        menuItems:[
          {icon: 'mdi-home', title: 'Accueil', route: '/'},
          {icon: 'mdi-cash', title: 'Envoi', route: '/envoi'},
          {icon: 'mdi-cash-multiple', title: ' Retrait', route: '/retrait'},
          {icon: 'mdi-swap-horizontal', title: 'Transactions ', route: '/transactions'},
        ]
      }
    }

    }
</script>
