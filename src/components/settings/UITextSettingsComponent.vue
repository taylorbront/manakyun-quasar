<template>
  <p class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">
    Configure settings for the user interface text.
  </p>
  <div class="row">
    <div class="col-12">
      <p class="ui-fsize-12 q-mb-none">UI Font Size</p>
    </div>
    <div class="col-12 row justify-start items-center">
      <div style="flex-grow: 1;">
        <q-slider v-model="userSettings.uiFontSizeMultiplier" :min="0.8" :max="1.4" :step="0.05" snap label class="max-width-500"/>
      </div>
      <q-btn :class="{invisible: userSettings.uiFontSizeMultiplier === userSettingsDefaults.uiFontSizeMultiplier}"
        @click="userSettings.uiFontSizeMultiplier = userSettingsDefaults.uiFontSizeMultiplier" flat round icon="restart_alt" color="primary">
        <q-tooltip class="ui-fsize-11" :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
      </q-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore, userSettingsDefaults } from '@/stores/global-store'
import { ToolbarConfig } from '@/types'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import { TOOLTIP_DELAY } from '@/applicationSettings'
import { PLATFORM_APP_MODE } from '@/services/keys'

const appMode = inject<boolean>(PLATFORM_APP_MODE)
type EmitTypes = {
  (event: 'onBackPressed'): void,
}
const emit = defineEmits<EmitTypes>()

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}

const $i18n = useI18n()
const $q = useQuasar()
// const router = useRouter()
const globalStore = useGlobalStore()
const { userSettings } = storeToRefs(globalStore)
const pageToolbarConfig: ToolbarConfig = {
  title: 'UI Text',
  icon: 'arrow_back',
  mode: 'back',
  iconLabel: 'back',
  btnCallback: onBackButton
}

onMounted(() => {
  if (appMode) {
    globalStore.setToolbarConfig(pageToolbarConfig)
  }
})

function onBackButton (): boolean {
  emit('onBackPressed')
  return true
}

defineExpose({
  onBackButton
})

</script>

<style>
  .q-field--dense .q-field__control, .q-field--dense .q-field__marginal {
    height: auto;
  }
  .q-field__native, .q-field__prefix, .q-field__suffix, .q-field__input {
    line-height: normal;
  }
</style>

<style scoped>
.spinner-label {
  min-height: 40px;
}
</style>
