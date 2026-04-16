<template>
    <div class="q-pa-sm" :class="[{'full-width':appMode, 'max-width-1100':!appMode}]">
      <p class="ui-fsize-15 q-ml-sm" v-if="!appMode">Appearance Settings</p>
      <p class="ui-fsize-1 q-ml-sm" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">Configure settings related to Manakyun's appearance.</p>
      <q-separator v-if="!appMode" class="q-my-sm"/>
      <div class="row full-width">
        <div v-if="appMode" class="full-width">
          <p class="ui-fsize-13 q-mt-sm q-mb-md">General</p>
          <q-list>
            <q-item>
              <q-item-section>
                <q-item-label class="ui-fsize-12">Theme</q-item-label>
              </q-item-section>
              <q-item-section side >
                <q-toggle v-model="userSettings.darkMode" :label="darkModeLabel" color="primary" class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]"/>
              </q-item-section>
            </q-item>
          </q-list>
          <div class="">
            <q-separator class="q-mt-sm" />
            <p class="ui-fsize-13 q-mt-sm q-my-md">Japanese Text</p>
            <q-list separator>
              <q-item clickabl v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.FONT)">Font</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ jpFontOption.label }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.FONT_SIZE)">Text size</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ userSettings.jpFontSizeMultiplier }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.FONT_LINE_HEIGHT)">Line spacing</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ userSettings.jpLineSpacingMultiplier }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.RUBY_MODE)">Furigana</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ rubyOption.label }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.RUBY_SIZE)">Furigana size</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ userSettings.rubyFontSizeMultiplier }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item clickable v-ripple>
                <q-item-section>
                  <q-item-label class="ui-fsize-12" @click="openJPFontEdit(JP_TEXT_MODE.RUBY_COLOR)">Furigana color</q-item-label>
                  <q-item-label class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">{{ userSettings.rubyFontColor }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
          <div class="q-pb-lg">
            <q-separator class="q-mt-sm" />
            <p class="ui-fsize-13 q-mt-sm q-my-md">UI Text</p>
            <p class="ui-fsize-12 q-mb-none q-ml-md">Font size</p>
            <div class="row justify-start items-center full-width q-pl-md">
              <div style="flex-grow: 1;">
                <q-slider v-model="userSettings.uiFontSizeMultiplier" :min="0.8" :max="1.4" :step="0.05" snap label class="max-width-500"/>
              </div>
              <q-btn :class="{invisible: userSettings.uiFontSizeMultiplier === userSettingsDefaults.uiFontSizeMultiplier}"
                @click="userSettings.uiFontSizeMultiplier = userSettingsDefaults.uiFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                <q-tooltip  class="ui-fsize-1" :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
              </q-btn>
            </div>
            <div class="q-pl-md text-red ui-fsize-09" v-show="userSettings.uiFontSizeMultiplier > 1">
              Note: Increasing text size may affect the layout of some user interface components.
            </div>
          </div>
        </div>
        <div v-else>
            <p class="ui-fsize-14 q-mt-sm q-mb-md q-ml-sm">General</p>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Font</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <q-toggle v-model="userSettings.darkMode" :label="darkModeLabel" color="primary" class="ui-fsize-1" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]"/>
              </div>
            </div>
            <p class="ui-fsize-14 q-mt-sm q-mb-md q-ml-sm">Japanese Text</p>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Font</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <q-select class="q-selection" square outlined dense v-model="jpFontOption" :options="mkFonts" />
              </div>
            </div>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Font size</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <div style="flex-grow: 1;">
                  <q-slider v-model="userSettings.jpFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label />
                </div>
                <q-btn :class="{invisible: userSettings.jpFontSizeMultiplier === userSettingsDefaults.jpFontSizeMultiplier}"
                  @click="userSettings.jpFontSizeMultiplier = userSettingsDefaults.jpFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                  <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
                </q-btn>
              </div>
            </div>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Line spacing</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <div style="flex-grow: 1;">
                  <q-slider v-model="userSettings.jpLineSpacingMultiplier" :min="0.8" :max="2" :step="0.05" snap label/>
                </div>
                <q-btn :class="{invisible: userSettings.jpLineSpacingMultiplier === userSettingsDefaults.jpLineSpacingMultiplier}"
                  @click="userSettings.jpLineSpacingMultiplier = userSettingsDefaults.jpLineSpacingMultiplier" flat round icon="restart_alt" color="primary">
                  <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
                </q-btn>
              </div>
            </div>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Furigana size</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <div style="flex-grow: 1;">
                  <q-slider v-model="userSettings.rubyFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label/>
                </div>
                <q-btn :class="{invisible: userSettings.rubyFontSizeMultiplier === userSettingsDefaults.rubyFontSizeMultiplier}"
                  @click="userSettings.rubyFontSizeMultiplier = userSettingsDefaults.rubyFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                  <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
                </q-btn>
              </div>
            </div>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Furigana color</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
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
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Furigana</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <q-select dense class="q-selection" square outlined v-model="rubyOption" :options="rubyModeOptions"/>
              </div>
            </div>
            <div class="row q-mt-md q-ml-md" >
              <p class="ui-fsize-12 q-mb-none" :class="[$q.dark.isActive ? 'text-grey-4' : 'text-grey-9', {}]">Example text:</p>
              <q-card flat bordered class="q-pa-sm" style="display: grid; justify-content: center; align-content: center;">
<!--                 <q-input v-model="testString" dense class="q-mx-md" input-class="testInputClass jp-text jp-fsize-15"/>
                <q-input v-model="testString2" dense class="q-mx-md q-mt-md" input-class="testInputClass jp-fsize-15"/> -->
                <p class="q-my-none jp-text jp-fsize-15 ruby-text ruby-fsize-1" style="grid-row: 1; grid-column: 1;" :class="[globalStore.rubyUnderCSSClass]">すべての<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は<ruby><rb>生</rb><rt>う</rt></ruby>まれながらにして<ruby><rb>自由</rb><rt>じゆう</rt></ruby>であり、かつ、<ruby><rb>尊厳</rb><rt>そんげん</rt></ruby>と<ruby><rb>権利</rb><rt>けんり</rt></ruby>とについて<ruby><rb>平等</rb><rt>びょうどう</rt></ruby>である。<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は、<ruby><rb>理性</rb><rt>りせい</rt></ruby>と<ruby><rb>良心</rb><rt>りょうしん</rt></ruby>とを<ruby><rb>授</rb><rt>さず</rt></ruby>けられており、<ruby><rb>互</rb><rt>たが</rt></ruby>いに<ruby><rb>同胞</rb><rt>どうほう</rt></ruby>の<ruby><rb>精神</rb><rt>せいしん</rt></ruby>をもって<ruby><rb>行動</rb><rt>こうどう</rt></ruby>しなければならない。</p>
                <div class="fit row justify-center items-center no-pointer-events" style="grid-row: 1; grid-column: 1;">
                  <q-spinner-pie v-show="fontLoading" color="primary" size="4em"/>
                </div>
              </q-card>
            </div>
            <p class="ui-fsize-14 q-mt-sm q-mb-md q-ml-sm">UI Text</p>
            <div class="row q-ml-md q-mb-md justify-between">
              <p class="ui-fsize-12 q-mb-none">Font size</p>
              <div class="row justify-start items-center max-width-500" style="width: 60%;">
                <div style="flex-grow: 1;">
                  <q-slider v-model="userSettings.uiFontSizeMultiplier" :min="0.8" :max="1.4" :step="0.05" snap label />
                </div>
                <q-btn :class="{invisible: userSettings.uiFontSizeMultiplier === userSettingsDefaults.uiFontSizeMultiplier}"
                  @click="userSettings.uiFontSizeMultiplier = userSettingsDefaults.uiFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                  <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
                </q-btn>
              </div>
            </div>
          </div>
      </div>
    </div>

    <MKDialoge v-model="jpFontEdit" full-height @hide="onJPFontEditClose">
      <div class="fit column justify-start q-pa-sm no-wrap" >
        <OverlayScrollbarsComponent ref="scrollbarsRef" defer :options="scrollbarOptions" class="flex-grow">
          <p class="ui-fsize-1 q-mb-none">Example text:</p>
          <q-card flat class="" style="display: grid; justify-content: center; align-content: center;">
            <!-- <q-input v-model="testString" dense class="q-mx-md" input-class="testInputClass jp-text jp-fsize-15"/>
            <q-input v-model="testString2" dense class="q-mx-md q-mt-md" input-class="testInputClass jp-fsize-15"/> -->
            <p class="q-my-none jp-text jp-fsize-15 ruby-text ruby-fsize-1" style="grid-row: 1; grid-column: 1;" :class="[globalStore.rubyUnderCSSClass]">
              すべての<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は<ruby><rb>生</rb><rt>う</rt></ruby>まれながらにして<ruby><rb>自由</rb><rt>じゆう</rt></ruby>であり、かつ、<ruby><rb>尊厳</rb><rt>そんげん</rt></ruby>と<ruby><rb>権利</rb><rt>けんり</rt></ruby>とについて<ruby><rb>平等</rb><rt>びょうどう</rt></ruby>である。<ruby><rb>人間</rb><rt>にんげん</rt></ruby>は、<ruby><rb>理性</rb><rt>りせい</rt></ruby>と<ruby><rb>良心</rb><rt>りょうしん</rt></ruby>とを<ruby><rb>授</rb><rt>さず</rt></ruby>けられており、<ruby><rb>互</rb><rt>たが</rt></ruby>いに<ruby><rb>同胞</rb><rt>どうほう</rt></ruby>の<ruby><rb>精神</rb><rt>せいしん</rt></ruby>をもって<ruby><rb>行動</rb><rt>こうどう</rt></ruby>しなければならない
            </p>
            <div class="fit row justify-center items-center no-pointer-events" style="grid-row: 1; grid-column: 1;">
              <q-spinner-pie v-show="fontLoading" color="primary" size="4em"/>
            </div>
          </q-card>
        </OverlayScrollbarsComponent>
        <div class="column items-center full-width">
          <div v-if="jpFOntEditMode === JP_TEXT_MODE.FONT" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Font</p>
            <q-select class="q-selection full-width" square outlined dense v-model="jpFontOption" :options="mkFonts" />
          </div>
          <div v-else-if="jpFOntEditMode === JP_TEXT_MODE.FONT_SIZE" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Text Size</p>
            <div class="row justify-start items-center full-width">
              <div style="flex-grow: 1;">
                <q-slider v-model="userSettings.jpFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label class="max-width-500"/>
              </div>
              <q-btn :class="{invisible: userSettings.jpFontSizeMultiplier === userSettingsDefaults.jpFontSizeMultiplier}"
                @click="userSettings.jpFontSizeMultiplier = userSettingsDefaults.jpFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                <q-tooltip  class="ui-fsize-1" :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
              </q-btn>
            </div>
          </div>
          <div v-else-if="jpFOntEditMode === JP_TEXT_MODE.FONT_LINE_HEIGHT" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Line spacing</p>
            <div class="row justify-start items-center full-width">
              <div style="flex-grow: 1;">
                <q-slider v-model="userSettings.jpLineSpacingMultiplier" :min="0.8" :max="2" :step="0.05" snap label class="max-width-500"/>
              </div>
              <q-btn :class="{invisible: userSettings.jpLineSpacingMultiplier === userSettingsDefaults.jpLineSpacingMultiplier}"
                @click="userSettings.jpLineSpacingMultiplier = userSettingsDefaults.jpLineSpacingMultiplier" flat round icon="restart_alt" color="primary">
                <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
              </q-btn>
            </div>
          </div>
          <div v-else-if="jpFOntEditMode === JP_TEXT_MODE.RUBY_MODE" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Furigana</p>
            <q-select dense class="q-selection full-width" square outlined v-model="rubyOption" :options="rubyModeOptions">
              <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
            </q-select>
          </div>
          <div v-else-if="jpFOntEditMode === JP_TEXT_MODE.RUBY_SIZE" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Furigana size</p>
            <div class="row justify-start items-center full-width">
              <div style="flex-grow: 1;">
                <q-slider v-model="userSettings.rubyFontSizeMultiplier" :min="0.5" :max="3" :step="0.1" snap label class="max-width-500"/>
              </div>
              <q-btn :class="{invisible: userSettings.rubyFontSizeMultiplier === userSettingsDefaults.rubyFontSizeMultiplier}"
                @click="userSettings.rubyFontSizeMultiplier = userSettingsDefaults.rubyFontSizeMultiplier" flat round icon="restart_alt" color="primary">
                <q-tooltip :delay="TOOLTIP_DELAY">{{ $i18n.t('AppearanceSettingsPage.settings.tooltips.reset') }}</q-tooltip>
              </q-btn>
            </div>
          </div>
          <div v-else-if="jpFOntEditMode === JP_TEXT_MODE.RUBY_COLOR" class="column items-center full-width">
            <p class="ui-fsize-12 q-mb-none text-left full-width">Furigana color</p>
            <div class="row justify-start items-center full-width">
              <q-field ref="colorPickerField" outlined dense class="cursor-pointer flex-grow" clearable>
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
          <q-btn label="Close" color="red" @click="onJPFontEditClose" class="q-mt-sm"/>
        </div>
      </div>
    </MKDialoge>
</template>

<script setup lang="ts">
import { computed, inject, ref, Ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore, userSettingsDefaults } from '@/stores/global-store'
import { ToolbarConfig, RubyMode, Optionable, OverlayScrollbarOptions } from '@/types'
import { gracefulLoad } from '@/helpers/helpers'
import { useI18n } from 'vue-i18n'
import { useQuasar, QField } from 'quasar'
import { Subject } from 'rxjs'
import { PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import { TOOLTIP_DELAY } from '@/applicationSettings'
import mkFonts from '@/css/fonts/MkFonts'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'

const enum JP_TEXT_MODE {
  FONT = 'jp_font',
  FONT_SIZE = 'jp_font_size',
  FONT_LINE_HEIGHT = 'jp_font_line_height',
  RUBY_SIZE = 'jp_ruby_size',
  RUBY_COLOR = 'jp_ruby_color',
  RUBY_MODE = 'jp_ruby_mode',
}

const scrollbarsRef = ref<InstanceType<typeof OverlayScrollbarsComponent> | null>(null)
const appMode = inject<boolean>(PLATFORM_APP_MODE)
const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)

scrollbarsRef.value?.$forceUpdate()

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}

const $i18n = useI18n()
const $q = useQuasar()
const globalStore = useGlobalStore()
const { userSettings } = storeToRefs(globalStore)
const colorPickerPopup = ref(false)
const colorPickerField = ref<InstanceType<typeof QField> | null>(null)
const fontLoading = ref(false)
let fontLoadingSub: Subject<boolean> = new Subject<boolean>()
const pageToolbarConfig: ToolbarConfig = {
  title: $i18n.t('AppearanceSettingsPage.title.app_mode'),
  icon: 'menu',
  mode: 'menu',
  iconLabel: $i18n.t('MainPage.toolbar.icon_label'),
  btnCallback: globalStore.toggleLeftDrawer
}
const jpFontEdit = ref(false)
const jpFOntEditMode: Ref<JP_TEXT_MODE> = ref(JP_TEXT_MODE.FONT)
let colorPickerEventAttached = false

if (appMode) {
  globalStore.setToolbarConfig(pageToolbarConfig)
}

const darkModeLabel = computed(() => userSettings.value.darkMode ? 'Dark theme' : 'Light theme')

watch(() => userSettings.value.jpFontSizeMultiplier, () => {
  scrollbarsRef.value?.osInstance()?.update(true)
})
watch(() => userSettings.value.jpFontFamily, () => {
  scrollbarsRef.value?.osInstance()?.update(true)
})
watch(() => userSettings.value.jpLineSpacingMultiplier, () => {
  scrollbarsRef.value?.osInstance()?.update(true)
})
watch(() => userSettings.value.rubyFontFamily, () => {
  scrollbarsRef.value?.osInstance()?.update(true)
})
watch(() => userSettings.value.rubyFontSizeMultiplier, () => {
  scrollbarsRef.value?.osInstance()?.update(true)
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

function openJPFontEdit (mode: JP_TEXT_MODE) {
  if (mode === JP_TEXT_MODE.RUBY_COLOR) {
    if (!colorPickerEventAttached) {
      const colorAttachPoll = setInterval(() => {
        if (colorPickerField.value) {
          colorPickerField.value.$el.addEventListener('click', toggleColorPicker)
          colorPickerEventAttached = true
          clearInterval(colorAttachPoll)
        }
      }, 200)
    }
  }

  jpFontEdit.value = true
  jpFOntEditMode.value = mode
}

function onJPFontEditClose () {
  jpFontEdit.value = false
  colorPickerEventAttached = false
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

function toggleColorPicker () {
  console.log('toggleColorPicker')
  colorPickerPopup.value = !colorPickerPopup.value
}

function onBackButton (): boolean {
  return false
}

defineExpose({
  onBackButton
})

</script>

<style scoped>
.spinner-label {
  min-height: 40px;
}
</style>
