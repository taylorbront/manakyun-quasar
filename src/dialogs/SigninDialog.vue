<template>
    <q-card bordered class="signin-dialog-card">
      <q-card-section>
        <div class="text-h5">Welcome back!</div>
      </q-card-section>
      <q-card-section class="">
        <p class="text-body1 q-my-none">It seems like you have been gone for a long time. In order to keep your account
          safe and secure, we had to sign your current device out of Manakyun. To continue using your account, you need to sign back
          into Manakyun.
        </p>
      </q-card-section>

      <q-card-actions class="row justify-around items-center q-my-sm">
        <q-btn v-if="!appState.routeRequirement.auth_required" label="Don't sign in" color="red" @click="closeSigninDialog"/>
        <q-btn label="Sign In" color="primary" @click="signIn"/>
      </q-card-actions>
    </q-card>
</template>

<script setup lang="ts">
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

const router = useRouter()
const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)

function signIn (): void {
  // globalStore.requestSigninDialog(false)
  appState.value.showSigninDialog = false
  appState.value.signinDialogDismissed = true
  router.push({ name: 'signin' })
}

function closeSigninDialog (): void {
  appState.value.showSigninDialog = false
  appState.value.signinDialogDismissed = true
}
</script>

<style lang="css">
.signin-dialog-card {
  max-width: 700px !important;
}
</style>
