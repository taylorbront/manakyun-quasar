<template>
    <div class="column">
      <p class="ui-fsize-01">{{ `process.env.API: ${api}` }}</p>
      <p class="ui-fsize-01">{{ `process.env.MODE: ${mode}` }}</p>
      <p class="ui-fsize-01">{{ `process.env.DEBUGGING: ${debugging}` }}</p>
      <p class="ui-fsize-01">{{ `org: ${org}` }}</p>
      <q-toggle v-model="appState.showAds" :label="appState.showAds ? 'Ads on' : 'Ads off'" />
      <q-toggle v-model="globalStore.debugSettings.showMainPageSizeWidget" :label="globalStore.debugSettings.showMainPageSizeWidget ? 'Visible' : 'Hidden'" />
      <q-select
        v-model="locale"
        :options="languageOptions"
        label="App Language"
        dense
        borderless
        emit-value
        map-options
        options-dense
      />
    </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
// import { useQuasar } from 'quasar'
import { useGlobalStore } from '@/stores/global-store'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { APP_LANGAUGE } from '@/enums'

const api = ref(process.env.API)
const mode = ref(process.env.MODE)
const debugging = ref(process.env.DEBUGGING)
const org = ref(window.location.origin)

// const $q = useQuasar()
const $i18n = useI18n()
const globalStore = useGlobalStore()
const { appState, userSettings } = storeToRefs(globalStore)
// TODO need to watch this and force a page re-render when altered
const { locale } = useI18n({ useScope: 'global' })

watch(locale, () => {
  if (!(locale.value as APP_LANGAUGE)) throw Error('failed to change language. invalid locale')
  userSettings.value.appLang = locale.value as APP_LANGAUGE
})

const languageOptions = [
  {
    label: 'English',
    value: APP_LANGAUGE.ENGLISH
  },
  {
    label: 'Chinese (traditional)',
    value: APP_LANGAUGE.CHINESE_TRADITIONAL
  }
]

function onBackButton (): boolean {
  return false
}

defineExpose({
  onBackButton
})
</script>
