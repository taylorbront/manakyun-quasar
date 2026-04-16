<template>
  <q-card class="q-py-sm q-px-md" :class="{'container-menu': props.menuMode, 'container-dialog': !props.menuMode}" square flat :bordered="!props.menuMode">
    <div class="row items-center justify-start">
      <q-icon class="q-mr-sm" flat roud color="red" name="warning" size="2em" />
      <p class="q-my-none text-h5">Errors</p>
    </div>
    <div class="q-mt-lg">
      <p class="q-my-xs text-weight-bold error-message-title">Abnormal date/time</p>
      <p class="q-my-sm">Your device's time does not match our server's time. This may cause problems when syncing your Manakyun data, such as vocabulary. Are the date and time settings on your device configured correctly?</p>
      <p class="q-my-sm">For more information, view this <a href="#">help page</a>, or you can <a href="#">contact us</a>.</p>
    </div>
    <div v-if="!props.menuMode" class="row justify-center items-center q-mt-lg q-mb-sm">
      <q-btn color="red" label="Close" dense @click="emit('onCloseButton')"/>
    </div>
  </q-card>
</template>

<script setup lang="ts">
interface Props {
  menuMode?: boolean,
}
const props = withDefaults(defineProps<Props>(), {
  menuMode: false
})
type EmitTypes = {
  (e: 'onCloseButton'): void,
}
const emit = defineEmits<EmitTypes>()
</script>

<style lang="css" scoped>
.container-dialog {
  min-width: 300px;
}
.container-menu {
  min-width: 250px;
  max-width: 60vw;
}
.error-message-title {
  font-size: 1.2em;
}
</style>
