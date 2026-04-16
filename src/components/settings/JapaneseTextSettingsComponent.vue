<template>
  <div class="row q-ml-sm q-mb-md justify-between">
    <div class="">
      <p class="ui-fsize-12 q-mb-none">Font</p>
    </div>
    <div class="">
      <q-select class="q-selection" square outlined dense v-model="jpFontOption" :options="mkFonts" />
    </div>
  </div>
  <div class="row q-ml-sm q-mb-md">
    <div class="col-12">
      <p class="ui-fsize-12 q-mb-none">Font size</p>
    </div>
    <div class="col-12 row justify-start items-center">
      <div style="flex-grow: 1;">
        <q-slider v-model="userSettings.jpFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label class="max-width-500"/>
      </div>
      <q-btn :class="{invisible: userSettings.jpFontSizeMultiplier === userSettingsDefaults.jpFontSizeMultiplier}"
        @click="userSettings.jpFontSizeMultiplier = userSettingsDefaults.jpFontSizeMultiplier" flat round icon="restart_alt" color="primary">
        <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
      </q-btn>
    </div>
  </div>
  <div class="row q-ml-sm q-mb-md">
    <div class="col-12">
      <p class="ui-fsize-12 q-mb-none">Line spacing</p>
    </div>
    <div class="col-12 row justify-start items-center">
      <div style="flex-grow: 1;">
        <q-slider v-model="userSettings.jpLineSpacingMultiplier" :min="0.8" :max="2" :step="0.05" snap label class="max-width-500"/>
      </div>
      <q-btn :class="{invisible: userSettings.jpLineSpacingMultiplier === userSettingsDefaults.jpLineSpacingMultiplier}"
        @click="userSettings.jpLineSpacingMultiplier = userSettingsDefaults.jpLineSpacingMultiplier" flat round icon="restart_alt" color="primary">
        <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
      </q-btn>
    </div>
  </div>
  <div class="row q-ml-sm q-mb-md">
    <div class="col-12">
      <p class="ui-fsize-12 q-mb-none">Furigana size</p>
    </div>
    <div class="col-12 row justify-start items-center">
      <div style="flex-grow: 1;">
        <q-slider v-model="userSettings.rubyFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label class="max-width-500"/>
      </div>
      <q-btn :class="{invisible: userSettings.rubyFontSizeMultiplier === userSettingsDefaults.rubyFontSizeMultiplier}"
        @click="userSettings.rubyFontSizeMultiplier = userSettingsDefaults.rubyFontSizeMultiplier" flat round icon="restart_alt" color="primary">
        <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
      </q-btn>
    </div>
  </div>
  <div class="row q-ml-sm q-mb-md justify-between">
    <div class="">
      <p class="ui-fsize-12 q-mb-none">Furigana color</p>
    </div>
    <div class="row justify-start items-center">
      <q-field ref="colorPickerField" outlined dense class="cursor-pointer" style="flex-grow: 1; max-width: 120px;" clearable>
        <div class="ruby-color row justify-between items-center full-width">
          <p class="q-my-none">{{ userSettings.rubyFontColor }}</p>
          <q-icon name="colorize">
            <q-popup-proxy v-model="colorPickerPopup" cover transition-show="scale" transition-hide="scale">
              <q-color v-model="userSettings.rubyFontColor" />
            </q-popup-proxy>
          </q-icon>
        </div>
      </q-field>
      <q-btn :class="{invisible: userSettings.rubyFontColor === userSettingsDefaults.rubyFontColor}"
        @click="userSettings.rubyFontColor = userSettingsDefaults.rubyFontColor" flat round icon="restart_alt" color="primary">
        <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
      </q-btn>
    </div>
  </div>
  <div class="row q-ml-sm q-mb-md">
    <div class="col-4">
      <p class="ui-fsize-12 q-mb-none">Furigana</p>
    </div>
    <div class="col-8">
      <q-select dense class="q-selection" square outlined v-model="rubyOption" :options="rubyModeOptions"/>
    </div>
  </div>
  <div class="row q-mt-md" >
    <q-card flat bordered class="q-pa-sm" style="display: grid; justify-content: center; align-content: center;">
      <q-input v-model="testString" dense class="q-mx-md" input-class="testInputClass jp-text jp-fsize-15"/>
      <q-input v-model="testString2" dense class="q-mx-md q-mt-md" input-class="testInputClass jp-fsize-15"/>
      <p class="q-my-none jp-text jp-fsize-15 ruby-text ruby-fsize-1" style="grid-row: 1; grid-column: 1;" :class="[globalStore.rubyUnderCSSClass]">すべての<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は<ruby><rb>生</rb><rt>う</rt></ruby>まれながらにして<ruby><rb>自由</rb><rt>じゆう</rt></ruby>であり、かつ、<ruby><rb>尊厳</rb><rt>そんげん</rt></ruby>と<ruby><rb>権利</rb><rt>けんり</rt></ruby>とについて<ruby><rb>平等</rb><rt>びょうどう</rt></ruby>である。<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は、<ruby><rb>理性</rb><rt>りせい</rt></ruby>と<ruby><rb>良心</rb><rt>りょうしん</rt></ruby>とを<ruby><rb>授</rb><rt>さず</rt></ruby>けられており、<ruby><rb>互</rb><rt>たが</rt></ruby>いに<ruby><rb>同胞</rb><rt>どうほう</rt></ruby>の<ruby><rb>精神</rb><rt>せいしん</rt></ruby>をもって<ruby><rb>行動</rb><rt>こうどう</rt></ruby>しなければならない。</p>
      <div class="fit row justify-center items-center no-pointer-events" style="grid-row: 1; grid-column: 1;">
        <q-spinner-pie v-show="fontLoading" color="primary" size="4em"/>
      </div>
    </q-card>
  </div>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="true">
</template>

<script setup lang="ts">
import { computed, ref, Ref, watch, nextTick, inject, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore, userSettingsDefaults } from '@/stores/global-store'
import { gracefulLoad } from '@/helpers/helpers'
import { RubyMode, Optionable, ToolbarConfig } from '@/types'
import mkFonts from '@/css/fonts/MkFonts'
import { useI18n } from 'vue-i18n'
import { QField } from 'quasar'
import { Subject } from 'rxjs'
import { TOOLTIP_DELAY } from '@/applicationSettings'
import { PLATFORM_APP_MODE } from '@/services/keys'
// import { useRouter } from 'vue-router'
// import { ROUTE_NAMES } from '@/router/routes'

const appMode = inject<boolean>(PLATFORM_APP_MODE)
type EmitTypes = {
  (event: 'onBackPressed'): void,
}
const emit = defineEmits<EmitTypes>()

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}

const $i18n = useI18n()
// const router = useRouter()
const colorPickerPopup = ref(false)
const colorPickerField = ref<InstanceType<typeof QField> | null>(null)
const globalStore = useGlobalStore()
const { userSettings } = storeToRefs(globalStore)
const fontLoading = ref(false)
let fontLoadingSub: Subject<boolean> = new Subject<boolean>()
const pageToolbarConfig: ToolbarConfig = {
  title: 'Japanese Text',
  icon: 'arrow_back',
  mode: 'back',
  iconLabel: 'back',
  btnCallback: onBackButton
}
const testString = ref('English or 日本語の文')
const testString2 = ref('2 English or 日本語の文')

onMounted(() => {
  if (appMode) {
    globalStore.setToolbarConfig(pageToolbarConfig)
  }
})

document.fonts.onloading = () => {
  fontLoadingSub = new Subject<boolean>()
  gracefulLoad(fontLoadingSub).subscribe({
    next: ({ loader }) => {
      fontLoading.value = loader
    }
  })
}
document.fonts.onloadingdone = () => {
  if (fontLoadingSub) fontLoadingSub.next(true)
}

/** ruby options */
const rubyOption: Ref<Optionable<RubyMode>> = ref({
  label: $i18n.t(`AppearanceSettingsPage.settings.ruby_mode.${userSettings.value.rubyMode}`),
  value: userSettings.value.rubyMode
})
watch(rubyOption, () => {
  userSettings.value.rubyMode = rubyOption.value.value
})
const rubyModeOptions: Optionable<RubyMode>[] = [
  {
    label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.bottom'),
    value: 'bottom'
  },
  {
    label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.top'),
    value: 'top'
  },
  {
    label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.none'),
    value: 'none'
  }
]
Object.freeze(rubyModeOptions)

const currentFont = mkFonts.find((font) => font.value === userSettings.value.jpFontFamily)
if (currentFont === undefined) throw new Error('userSettings.value.jpFontFamily is not recognized')
const jpFontOption: Ref<Optionable<string>> = ref({
  label: currentFont.label,
  value: userSettings.value.jpFontFamily
})
watch(jpFontOption, () => {
  userSettings.value.jpFontFamily = jpFontOption.value.value
})

nextTick(() => {
  if (colorPickerField.value) {
    (colorPickerField.value.$el).addEventListener('click', toggleColorPicker)
  } else {
    throw new Error('colorPickerField element not found')
  }
})

function toggleColorPicker () {
  console.log('toggleColorPicker')
  colorPickerPopup.value = !colorPickerPopup.value
}

const darkModeLabel = computed(() => userSettings.value.darkMode ? 'Dark theme' : 'Light theme')
// const fontExample = 'すべての{人間:にんげん}は、{生:う}まれながらにして{自由:じゆう}であり、かつ、{尊厳:そんげん}と{権利:けんり}とについて{平等:びょうどう}である。{人間:にんげん}は、{理性:りせい}と{良心:りょうしん}とを{授:さず}けられており、{互:たが}いに{同胞:どうほう}の{精神:せいしん}をもって{行動:こうどう}しなければならない。'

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
