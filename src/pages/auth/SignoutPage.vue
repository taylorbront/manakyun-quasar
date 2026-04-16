<template>
  <div class="fit column items-center justify-center">
    <q-carousel height="600px"
        v-model="slide" transition-prev="slide-right" transition-next="slide-left" animated transition-duration="450"
        control-color="primary" class="signin-carousel" keep-alive>
      <q-carousel-slide :name="SIGNIN_COMP_SLIDE.AUTH_PENDING" class="column justify-center items-center">
        <div class="row justify-center full-width"><q-spinner-cube color="primary" size="4em"/></div>
        <p class="text-center text-h5">Verifying your sign-in status...</p>
      </q-carousel-slide>
      <q-carousel-slide :name="SIGNIN_COMP_SLIDE.LOGOUT_BTN" class="column justify-center items-center">
        <p class="text-h5">Sign out of your account</p>
        <p class="text-h5">さようなら</p>
        <q-btn class="btn-filled" no-caps :loading="signOutLoader" icon="logout" label="Sign out" @click="signout" ></q-btn>
      </q-carousel-slide>
      <q-carousel-slide :name="SIGNIN_COMP_SLIDE.LOGGED_OUT" class="column justify-center items-center">
        <p class="text-h5">You have been signed out.</p>
        <q-btn class="btn-filled" no-caps icon="account_circle" label="Sign In" :to="ROUTE_NAMES.SIGN_IN"></q-btn>
      </q-carousel-slide>
      <q-carousel-slide :name="SIGNIN_COMP_SLIDE.NOT_AUTHED" class="column justify-center items-center">
        <p class="text-h5">You are not currently signed in to Manakyun.</p>
        <q-btn class="btn-filled" no-caps icon="account_circle" label="Sign In" :to="ROUTE_NAMES.SIGN_IN"></q-btn>
      </q-carousel-slide>
    </q-carousel>
  </div>
</template>

<script setup lang="ts">
import { ref, inject } from 'vue'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { gracefulLoad } from '@/helpers/helpers'
import { Subscription } from 'rxjs'
import { Nullable } from '@/types'
import { AuthService } from '@/services/auth/AuthService'
import { AUTH_SERVICE_KEY } from '@/services/keys'
import { ROUTE_NAMES } from '@/router/routes'

const enum SIGNIN_COMP_SLIDE {
  AUTH_PENDING = 'auth_pending',
  NOT_AUTHED = 'not_authed',
  LOGOUT_BTN = 'logout_btn',
  LOGGED_OUT = 'logged_out',
}

const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)
let loadingSub: Nullable<Subscription> = null
const signOutLoader = ref(false)

const authService = inject<AuthService>(AUTH_SERVICE_KEY)
if (!authService) {
  throw new Error('Service [AuthService] is missing')
}

const slide = ref(appState.value.firstPage ? SIGNIN_COMP_SLIDE.AUTH_PENDING : SIGNIN_COMP_SLIDE.LOGOUT_BTN)

gracefulLoad(globalStore.sessionRefreshed, 0, 3000).subscribe({
  next: (resultEmitted) => {
    if (resultEmitted.emitted) {
      if (!appState.value.userIsAuthed) slide.value = SIGNIN_COMP_SLIDE.NOT_AUTHED
      else slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN
    }
  },
  error: (err) => {
    console.error(err)
    slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN
  }
})

function signout () {
  if (!authService) throw new Error('Service [AuthService] is missing')
  loadingSub = gracefulLoad(authService.signoutUser()).subscribe({
    next: (resultEmitted) => {
      if (resultEmitted.emitted) {
        slide.value = SIGNIN_COMP_SLIDE.LOGGED_OUT
        loadingSub?.unsubscribe()
      }
      signOutLoader.value = resultEmitted.loader
    },
    error: (err) => {
      console.error(err)
      slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN
      loadingSub?.unsubscribe()
      signOutLoader.value = false
    }
  })
}

</script>
