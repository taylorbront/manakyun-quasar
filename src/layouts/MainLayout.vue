<template>
  <q-layout view="lHh Lpr lFf">
    <q-header class="">
      <q-toolbar v-if="appMode" class="q-px-xs">
        <div style="position: relative;" class="row justify-between items-center full-width">
          <q-btn id="mk-app-btn" flat dense round :icon="appState.toolbarConfig.icon" :aria-label="appState.toolbarConfig.iconLabel" @click.stop.prevent="mainIconClicked"/>
          <div style="position: absolute; left:34px;" class="row items-center">
            <q-toolbar-title class="ui-fsize-12" v-if="showTitle" :class="{'q-pl-none': appMode}">{{ appState.toolbarConfig.title }}</q-toolbar-title>
          </div>
          <div class="row items-center justify-end" style="flex-grow: 1;" id="searchBarContainer">
            <div v-if="showOtherIcons">
            </div>
            <Transition name="searchbar-anim" @after-leave="searchBarAfterLeave"  @leave="searchBarLeave">
              <q-input v-if="appSearchModeProxy" ref="searchInputRef" class="searchbar-input" outlined dense :placeholder="toolbarSearchPlaceholder" v-model="searchBarModel" :loading="toolbarSearchLoading"
                square :dark="$q.dark.isActive" :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-white'" :key="appSearchModeProxy">
                <template v-slot:prepend>
                  <q-icon name="search" />
                </template>
                <template v-slot:append>
                  <Transition appear enter-active-class="animated fadeIn" leave-active-class="animated fadeOut">
                    <q-btn v-if="showSearcBarCloseBtn" flat round icon="close" class="cursor-pointer" @click="disableSearchMode" />
                  </Transition>
                </template>
              </q-input>
            </Transition>
            <q-btn v-if="showSearchBtn" flat round color="white" icon="search" @click.stop.prevent="activateSearchMode" />
          </div>
          <div v-if="showSearchBtn" class="row items-center justify-end">
            <div v-if="showSearchBtn && globalStore.hasPremium1Subscription" class="row items-center justify-center">
              <q-btn v-if="appState.timediff_error" flat round icon="warning" color="red">
                <q-menu anchor="bottom middle" self="top middle" transition-show="jump-down" transition-hide="jump-up">
                  <TimediffErrorComponent menu-mode />
                </q-menu>
              </q-btn>
              <div v-if="!appState.network">
                <q-btn flat round icon="offline_bolt" color="white"/>
              </div>
            </div>
          </div>
        </div>
      </q-toolbar>
      <q-toolbar v-else class="">
        <div class="row items-center justify-between full-width">
            <div class="row items-center justify-start">
              <q-btn id="mk-app-btn" flat :icon="appState.toolbarConfig.icon" :aria-label="appState.toolbarConfig.iconLabel" @click.stop.prevent="mainIconClicked"/>
              <link rel="prefetch" href="icons/favicon-32x32.png" />
              <div class="row items-center justify-start" v-if="appState.drawerIsOverlay">
                <img src="icons/favicon-32x32.png" class="q-pl-sm" />
                <q-toolbar-title v-if="$q.screen.gt.sm" class="q-px-sm">{{ appState.toolbarConfig.title }}</q-toolbar-title>
              </div>
            </div>
          <q-input v-if="!$q.screen.xs" class="toolbar-search q-mx-md" outlined dense clearable :placeholder="toolbarSearchPlaceholder" v-model="searchBarModel" :loading="toolbarSearchLoading"
            square style="max-width: 550px;"
            @click.stop.prevent="activateSearchMode">
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
          </q-input>
          <div>
            <q-btn flat round color="white" icon="more_vert" />
          </div>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer @before-hide="drawerBeforeHide" v-model="appState.drawerOpen" show-if-above bordered :width="241" @on-layout="drawerModeChange">
        <div class="column items-center justify-center fit" :class="{'drawer-bg-dark':$q.dark.isActive, 'drawer-bg-light':!$q.dark.isActive}">

        <div class="column items-center full-width" style="flex-shrink: 1; background-color: transparent;">
          <div class="column items-center q-mb-sm relative-position" style="background-color: transparent;">
            <link v-if="Platform.is.nativeMobile || Platform.is.electron" rel="prefetch" href="images/app-logo-96x96.png" />
            <div class="diarama q-pa-none q-ma-none" style="width: 240px; height: 110px; overflow: hidden;"></div>
            <!-- <img src="images/pink-bg.jpg" height="240" width="240" class="" /> -->
            <p class="text-h4 q-my-none absolute" style="top: 80px; margin: auto; background-color: transparent;">{{  $i18n.t('MainLayout.nav_drawer.app_title') }}</p>
          </div>
<!--             <div v-if="appState.userIsAuthed && userInfo && displayUsername" style="width: 100%;" class="row items-center justify-center">
            <q-icon name="account_circle" size="1.2rem" class="q-mr-sm"/>
            <p class="text-subtitle1 q-my-none">{{ userInfo.username }}</p>
          </div> -->
          <div v-if="!appState.userIsAuthed" class="full-width column items-center q-my-sm">
            <q-btn class="btn-filled" no-caps icon="account_circle" label="Sign in" :to="{name: ROUTE_NAMES.SIGN_IN}"/>
          </div>
          <div v-if="debugging" class="full-width column items-center q-my-sm">
            <q-btn class="btn-filled" no-caps icon="cloud" label="Sync Vocab" @click="debugSyncVocab"/>
          </div>
        </div>
        <div class="column items-center full-width left-nav-win" style="flex-grow: 1;">

        <q-carousel
            v-model="navPanelSlide"
            transition-prev="slide-right"
            transition-next="slide-left"
            animated
            keep-alive
            height="100%"
            class="full-width"
            @before-transition="beforeTransition"
            style="background-color: transparent;"
          >
          <q-carousel-slide name="main" class="fit q-pa-none q-ma-none" style="background-color: transparent;">
            <q-scroll-area :thumb-style="thumbStyle" class="fit" style="background-color: transparent;">

              <!--
              <div v-if="offlineState.offlineMode && !appState.network" style="width: 100%;" class="column items-center q-mt-md">
                <q-btn color="primary" icon="how_to_reg" :label="userInfo?.name ?? 'unknown'"/>
              </div>
              <div v-else-if="!appState.initAuthCheckFinished" style="width: 100%;" class="column items-center q-mt-md">
                  <q-skeleton type="QBtn"/>
              </div>
              <div v-else-if="!appState.userIsAuthed || !userInfo" style="width: 100%;" class="column items-center q-mt-md">
                  <q-btn color="primary" icon="how_to_reg" label="Sign In" :to="signingPathName"/>
              </div>
              <div v-else-if="appState.userIsAuthed && userInfo" style="width: 100%;" class="column items-center q-mt-md">
                <q-btn round color="primary" icon="account_circle" size="md"/>
                <p class="text-subtitle1 q-mt-sm">{{ userInfo.email }}</p>
              </div>
              -->
                <q-list :dense="Platform.is.desktop">
                  <q-item-label header class="q-py-sm ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.main.title') }}</q-item-label>
                  <q-item v-for="mainLink in mainLinks" clickable :to="mainLink.route" :key="mainLink.title" exact active-class="nav-drawer-item-active">
                    <q-item-section avatar>
                      <q-icon :name="mainLink.icon" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">{{ mainLink.title }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item-label header class="q-py-sm q-mt-md ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.learn.title') }}</q-item-label>

                  <q-item clickable @click="goToNavPanelSlide('vocabulary')" :active="routeLevel1 == 'vocabulary'" active-class="nav-drawer-item-active">
                    <q-item-section avatar>
                      <q-icon name="format_list_bulleted" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">{{ $i18n.t('MainLayout.nav_drawer.categories.learn.pages.vocabulary') }}</q-item-label>
                    </q-item-section>

                    <q-item-section avatar>
                      <q-icon name="navigate_next" />
                    </q-item-section>
                  </q-item>

                  <!-- <q-item clickable @click="goToNavPanelSlide('lessons')" :active="routeLevel1 == 'lessons'">
                    <q-item-section avatar>
                      <q-icon name="school" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">Lessons</q-item-label>
                    </q-item-section>

                    <q-item-section avatar>
                      <q-icon name="navigate_next" />
                    </q-item-section>
                  </q-item> -->

                  <!-- <q-item-label header class="q-py-sm q-mt-md ui-fsize-09">Practice</q-item-label>

                  <q-item v-for="practiceLink in practiceLinks" clickable :to="practiceLink.route" :key="practiceLink.title" exact>
                    <q-item-section avatar>
                      <q-icon :name="practiceLink.icon" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">{{ practiceLink.title }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item clickable @click="goToNavPanelSlide('jlpt')" :active="routeLevel2 == 'practice.jlpt'">
                    <q-item-section avatar>
                      <q-icon name="lock" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">JLPT</q-item-label>
                    </q-item-section>

                    <q-item-section avatar>
                      <q-icon name="navigate_next" />
                    </q-item-section>
                  </q-item> -->

                  <q-item-label header class="q-py-sm q-mt-md ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.reference.title') }}</q-item-label>
                  <q-item v-for="referenceLink in referenceLinks" clickable :to="referenceLink.route" :key="referenceLink.title" exact active-class="nav-drawer-item-active">
                    <q-item-section avatar>
                      <q-icon :name="referenceLink.icon" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">{{ referenceLink.title }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item-label header class="q-py-sm q-mt-md ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.personal.title') }}</q-item-label>
                  <q-item clickable @click="goToNavPanelSlide('settings')" :active="routeLevel1 == 'settings'" active-class="nav-drawer-item-active">
                    <q-item-section avatar>
                      <q-icon name="settings" />
                    </q-item-section>

                    <q-item-section>
                      <q-item-label class="ui-fsize-1">{{ $i18n.t('MainLayout.nav_drawer.categories.personal.pages.settings') }}</q-item-label>
                    </q-item-section>

                    <q-item-section avatar>
                      <q-icon name="navigate_next" />
                    </q-item-section>
                  </q-item>
                  <template v-for="personalLink in personalLinks" :key="personalLink.title">
                    <q-item v-if="!personalLink.route_requirement?.auth_required || (personalLink.route_requirement?.auth_required && appState.userIsAuthed)" clickable :to="personalLink.route" exact active-class="nav-drawer-item-active">
                      <q-item-section avatar>
                        <q-icon :name="personalLink.icon" />
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="ui-fsize-1">{{ personalLink.title }}</q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>

                </q-list>
                <div class="row justify-center items-center q-my-md" style="height: 110px">
                  <img src="images/oni_02_w76xh99.png"/>
                </div>
            </q-scroll-area>
          </q-carousel-slide>
          <q-carousel-slide name="vocabulary" class="fit q-pa-none q-ma-none">
            <q-scroll-area class="fit" :thumb-style="thumbStyle">
            <q-list :dense="Platform.is.desktop">
              <q-item clickable @click="goToNavPanelSlide('main')" class="q-mt-md q-mb-sm">
                  <q-item-section avatar>
                    <q-icon name="navigate_before" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ $i18n.t('MainLayout.nav_drawer.categories.main.title') }}</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item-label header class="q-py-sm ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.learn.pages.vocabulary') }}</q-item-label>
                <q-item v-for="vocabularyLink in vocabularyLinks" clickable :to="vocabularyLink.route" :key="vocabularyLink.title" exact active-class="nav-drawer-item-active">
                  <q-item-section avatar>
                    <q-icon :name="vocabularyLink.icon" />
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ vocabularyLink.title }}</q-item-label>
                  </q-item-section>
                </q-item>
            </q-list>
          </q-scroll-area>
          </q-carousel-slide>
<!--           <q-carousel-slide name="lessons" class="fit q-pa-none q-ma-none">
            <q-scroll-area class="fit" :thumb-style="thumbStyle">
            <q-list :dense="Platform.is.desktop">
              <q-item clickable @click="goToNavPanelSlide('main')" class="q-mt-md q-mb-sm">
                  <q-item-section avatar>
                    <q-icon name="navigate_before" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>Main</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item-label header class="q-py-sm ui-fsize-09">Lessons</q-item-label>
                <q-item v-for="learnLink in learnLinks" clickable :to="learnLink.route" :key="learnLink.title" exact>
                  <q-item-section avatar>
                    <q-icon :name="learnLink.icon" />
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ learnLink.title }}</q-item-label>
                  </q-item-section>
                </q-item>
            </q-list>
          </q-scroll-area>
          </q-carousel-slide> -->
          <!-- <q-carousel-slide name="jlpt" class="fit q-pa-none q-ma-none">
            <q-scroll-area class="fit" :thumb-style="thumbStyle">
            <q-list :dense="Platform.is.desktop">
              <q-item clickable @click="goToNavPanelSlide('main')" class="q-mt-md q-mb-sm">
                  <q-item-section avatar>
                    <q-icon name="navigate_before" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="ui-fsize-1">Main</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item-label header class="q-py-sm ui-fsize-09">JLPT Practice</q-item-label>
                <q-item v-for="JlptLink in JlptLinks" clickable :to="JlptLink.route" :key="JlptLink.title" exact>
                  <q-item-section avatar>
                    <q-icon :name="JlptLink.icon" />
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ JlptLink.title }}</q-item-label>
                  </q-item-section>
                </q-item>
            </q-list>
          </q-scroll-area>
          </q-carousel-slide> -->
          <q-carousel-slide name="settings" class="fit q-pa-none q-ma-none">
            <q-scroll-area class="fit" :thumb-style="thumbStyle">
            <q-list :dense="Platform.is.desktop">
              <q-item clickable @click="goToNavPanelSlide('main')" class="q-mt-md q-mb-sm">
                  <q-item-section avatar>
                    <q-icon name="navigate_before" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ $i18n.t('MainLayout.nav_drawer.categories.main.title') }}</q-item-label>
                  </q-item-section>
                </q-item>
                <q-item-label header class="q-py-sm ui-fsize-09">{{ $i18n.t('MainLayout.nav_drawer.categories.settings.title') }}</q-item-label>
                <q-item v-for="settingsLink in settingsLinks" clickable :to="settingsLink.route" :key="settingsLink.title" exact active-class="nav-drawer-item-active">
                  <q-item-section avatar>
                    <q-icon :name="settingsLink.icon" />
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="ui-fsize-1">{{ settingsLink.title }}</q-item-label>
                  </q-item-section>
                </q-item>
            </q-list>
          </q-scroll-area>
          </q-carousel-slide>
        </q-carousel>
        </div>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>

  <q-dialog v-model="showOfflineError">
    <OfflineErrorDialog></OfflineErrorDialog>
  </q-dialog>

</template>

<style scoped>
.header-bg {
  background: rgb(241,194,126);
  background: linear-gradient(171deg, rgba(241,194,126,1) 0%, rgba(241,158,126,1) 100%);
}
.drawer-bg-dark {
  /* background-color: #202020; */
  background: linear-gradient(180deg, rgba(29,29,29,1) 14%, rgba(33,33,33,1) 100%);
}
.drawer-bg-light {
  /* background-color: #202020; */
  background: linear-gradient(180deg, rgb(252, 252, 252) 14%, rgb(244, 244, 244) 100%);
}
.left-nav-win {
/*     background-color: #222225;
   background: rgb(29,29,29);
background: linear-gradient(180deg, rgba(29,29,29,1) 14%, rgba(34,34,37,1) 100%); */
}
.diarama {
    background-attachment:fixed;
    background-image: url(/images/pink-bg-02.jpg);
    /* background-image: linear-gradient(to bottom, rgba(0,0,0,0) 0%,rgba(0,0,0,0) 60%,rgba(29,29,29,1) 100%), url(/images/pink-bg-02.jpg); */
    -webkit-mask-image:-webkit-gradient(linear, left top, left bottom, from(rgba(0,0,0,1)), to(rgba(0,0,0,0)));
    mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%);
    background-position:top center;
    background-repeat:no-repeat;
    background-size:100% auto;
}
/*
https://animista.net/play/basic/scale-up/scale-up-hor-left
https://vuejs.org/guide/built-ins/transition.html#custom-transition-classes
*/
.searchbar-input {
  width: 100%;
}

.toolbar-search {
  flex-grow: 1;
}
.q-toolbar__title {
  flex: initial !important;
}

.searchbar-anim-enter-active {
  -webkit-animation: expand-up 0.27s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;
  animation: expand-up 0.27s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;
}
.searchbar-anim-leave-active {
  -webkit-animation: collapse-down 0.22s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
  animation: collapse-down 0.22s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
}

@-webkit-keyframes expand-up {
  0% {
    width: 50px;
  }
  100% {
    width: 100%;
  }
}
@keyframes expand-up {
  0% {
    width: 50px;
  }
  100% {
    width: 100%;
  }
}

@-webkit-keyframes collapse-down {
  0% {
    width: 100%;
  }
  100% {
    width: 50px;
  }
}
@keyframes collapse-down {
  0% {
    width: 100%;
  }
  100% {
    width: 50px;
  }
}

</style>

<script setup lang="ts">
import { ref, watch, computed, inject, nextTick } from 'vue'
import { PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS, VOCABULARY_SERVICE_KEY } from '@/services/keys'
// import { Collapse } from 'vue-collapsed' // https://www.npmjs.com/package/vue-collapsed?activeTab=readme
import { /* RouteLocationMatched, */ RouteLocationRaw, /* useRouter, */ useRoute } from 'vue-router'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { Platform, useQuasar, QInput, QDrawer } from 'quasar'
import { useI18n } from 'vue-i18n'
import OfflineErrorDialog from '@/dialogs/OfflineErrorDialog.vue'
import TimediffErrorComponent from '@/components/errors/TimediffError.vue'
import { OverlayScrollbarOptions, RouteRequirement } from '@/types'
import { ROUTE_NAMES } from '@/router/routes'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { TOAST_TIMEOUT } from '@/applicationSettings'

const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
if (vocabularyServiceAsync === undefined) {
  throw new Error('platformMobileBrowser injected var is missing')
}

const debugging = ref(process.env.DEBUGGING)
const globalStore = useGlobalStore()
const { appState } = storeToRefs(globalStore)
const $q = useQuasar()
const $i18n = useI18n()
// const referenceOpen = ref(false)
const appMode = inject<boolean>(PLATFORM_APP_MODE)
const appSearchModeProxy = ref(false)
const showTitle = ref(true)
const showSearchBtn = ref(true)
const showSearcBarCloseBtn = ref(false)
const toolbarSearchLoading = ref(false)
const toolbarSearchPlaceholder = ref(appMode ? $i18n.t('MainLayout.toolbar.search.placeholder.app_mode') : $i18n.t('MainLayout.toolbar.search.placeholder.normal_mode'))
const searchInputRef = ref<InstanceType<typeof QInput> | null>(null)
const searchBarModel = ref('')
const showOtherIcons = ref(true)
let drawerIsClosing = false
// const displayUsername = ref(process.env.DEV)
const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)

if (appMode === undefined) {
  throw new Error('platformMobileBrowser injected var is missing')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

type NavDrawerPanel = 'main' | 'vocabulary' | 'lessons' | 'jlpt' | 'settings'
interface EssentialLinkProps {
  title: string;
  route: RouteLocationRaw;
  icon: string;
  insetLevel?: number;
  exact?: boolean
  route_requirement?: RouteRequirement
}

watch(() => appState.value.searchMode, () => {
  if (appState.value.searchMode) {
    showOtherIcons.value = false
    nextTick(() => {
      appSearchModeProxy.value = true
    })
    showSearchBtn.value = false
    setTimeout(() => {
      showTitle.value = false
    }, 80)
    setTimeout(() => {
      toolbarSearchPlaceholder.value = appMode ? $i18n.t('MainLayout.toolbar.search.placeholder.app_mode') : $i18n.t('MainLayout.toolbar.search.placeholder.normal_mode')
      showSearcBarCloseBtn.value = true
    }, 200)
    setTimeout(() => {
      if (searchInputRef.value) searchInputRef.value.focus()
    }, 300)
  } else {
    if (searchInputRef.value) searchInputRef.value.blur()
    if (appMode) toolbarSearchPlaceholder.value = ''
    showSearcBarCloseBtn.value = false
    nextTick(() => {
      appSearchModeProxy.value = false
    })
    setTimeout(() => {
      showOtherIcons.value = true
    }, 250)
  }
})

nextTick(() => {
  if (appMode) {
    const drawerLefter = document.getElementsByClassName('q-drawer__opener fixed-left')
    if (drawerLefter && drawerLefter[0]) {
      drawerLefter[0].classList.add('no-pointer-events')
    } else {
      console.error('drawerLefter is missing')
    }
  }
})

let searchBarContainer = document.getElementById('searchBarContainer')
const mkAppBtn = document.getElementById('mk-app-btn')
document.addEventListener('click', (event) => {
  if (appState.value.drawerIsOverlay && (appState.value.drawerOpen || drawerIsClosing)) {
    return
  }
  if (!searchBarContainer) searchBarContainer = document.getElementById('searchBarContainer')
  const searchCard = document.getElementById('search-card-comp')
  if (searchCard && searchCard.contains(event.target as Node)) {
    return
  }
  if (searchBarContainer && searchBarContainer.contains(event.target as Node)) {
    return
  }
  if (mkAppBtn && mkAppBtn.contains(event.target as Node)) {
    return
  }
  appState.value.searchMode = false
})

function debugSyncVocab (): void {
  if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync not available')
  vocabularyServiceAsync.then((vocabService) => {
    vocabService.setSyncTarget()
    // vocabService.testGetUnsyncedLiebiaos()
    vocabService.hasLocalUnsycedVocabulary().then((val) => {
      if (val) {
        vocabService.syncVocab()
        console.log('has local unsynced!!!!')
      } else {
        vocabService.hasServerUnsycedVocabulary().then((syncNeeded) => {
          if (syncNeeded) {
            vocabService.syncVocab()
            console.log('server has unsynced vocab!')
          } else {
            $q.notify({
              timeout: TOAST_TIMEOUT,
              type: 'positive',
              message: 'No Sync needed'
            })
          }
        })
      }
    })
  })
}

function searchBarAfterLeave (): void {
  showSearchBtn.value = true
}

function searchBarLeave (): void {
  nextTick(() => {
    if (searchInputRef.value) searchInputRef.value.blur()
  })
  setTimeout(() => {
    showTitle.value = true
  }, 80)
}

function activateSearchMode (): void {
  appState.value.searchMode = true
}

function disableSearchMode (): void {
  appState.value.searchMode = false
}

function mainIconClicked (): void {
  console.log(appState.value.toolbarConfig)
  if (appState.value.toolbarConfig.mode === 'back') appState.value.searchMode = false
  appState.value.toolbarConfig.btnCallback()
}

function beforeTransition (): void {
  // workaround because the carousel events do not work
  thumbStyle.value.opacity = '0'
  thumbStyle.value.width = '0px'
  setTimeout(() => {
    thumbStyle.value.opacity = '0.4'
    thumbStyle.value.width = '8px'
  }, 550)
}

const thumbStyle = ref({
  opacity: '0.4',
  width: '8px'
})

const showOfflineError = computed(() => {
  return false
  // return !globalStore.hasLocalOrInternetConnection && !offlineState.value.offlineMode
})

const currentRoute = useRoute()
const routeLevel1 = ref('')
const routeLevel2 = ref('')
const routeLevel3 = ref('')

watch(currentRoute, () => {
  if (currentRoute.name) {
    const currentRountName = currentRoute.name.toString()
    const dotIndex = currentRountName.indexOf('.')
    if (dotIndex > 0) {
      const levels = currentRoute.name.toString().split('.')
      if (levels.length === 1) {
        routeLevel1.value = levels[0]
        routeLevel2.value = routeLevel1.value
        routeLevel3.value = routeLevel2.value
      } else if (levels.length === 2) {
        routeLevel1.value = levels[0]
        routeLevel2.value = `${levels[0]}.${levels[1]}`
        routeLevel3.value = routeLevel2.value
      } else if (levels.length === 3) {
        routeLevel1.value = levels[0]
        routeLevel2.value = `${levels[0]}.${levels[1]}`
        routeLevel3.value = `${levels[0]}.${levels[1]}.${levels[2]}`
      }
    } else {
      routeLevel1.value = currentRountName
      routeLevel2.value = currentRountName
    }
  } else {
    routeLevel1.value = '/'
    routeLevel2.value = ''
  }
}, { immediate: true })

const navPanelSlide = ref<NavDrawerPanel>('main')

function goToNavPanelSlide (navPanel: NavDrawerPanel): void {
  navPanelSlide.value = navPanel
}

function drawerBeforeHide (): void {
  drawerIsClosing = true
  setTimeout(() => {
    drawerIsClosing = false
  }, 200)
}

const mainLinks: EssentialLinkProps[] = [
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.main.pages.home'),
    icon: 'home',
    route: { name: 'home' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.main.pages.dictionary'),
    icon: 'toc',
    route: { name: 'dictionary' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.main.pages.getting_started'),
    icon: 'cake',
    route: { name: 'gettingstarted' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.main.pages.search'),
    icon: 'search',
    route: { name: 'search' }
  }
]

const learnLinks: EssentialLinkProps[] = [
  {
    title: 'Current Lesson',
    icon: 'watch',
    route: { name: 'lessons.current' }
  },
  {
    title: 'Beginner I',
    icon: 'egg',
    route: { name: 'lessons.beginnerI' }
  },
  {
    title: 'Beginner II',
    icon: 'icecream',
    route: { name: 'lessons.beginnerII' }
  },
  {
    title: 'Intermediate I',
    icon: 'icecream',
    route: { name: 'lessons.intermediateI' }
  },
  {
    title: 'Intermediate II',
    icon: 'tapas',
    route: { name: 'lessons.intermediateII' }
  },
  {
    title: 'Advanced I',
    icon: 'liquor',
    route: { name: 'lessons.advancedI' }
  },
  {
    title: 'Advanced II',
    icon: 'restaurant',
    route: { name: 'lessons.advancedII' }
  },
  {
    title: 'Progress',
    icon: 'leaderboard',
    route: { name: 'lessons.progress' }
  }
]

const vocabularyLinks: EssentialLinkProps[] = [
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.learn.pages.vocabulary'),
    icon: 'format_list_bulleted',
    route: { name: 'vocabulary' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.learn.pages.lists'),
    icon: 'format_list_numbered',
    route: { name: 'vocabulary.lists' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.learn.pages.tags'),
    icon: 'label',
    route: { name: 'vocabulary.tags' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.learn.pages.quiz'),
    icon: 'quiz',
    route: { name: 'vocabulary.quiz' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.learn.pages.summary'),
    icon: 'assessment',
    route: { name: 'vocabulary.summary' }
  }
]

const practiceLinks: EssentialLinkProps[] = [
  {
    title: 'Kanji',
    icon: 'lock',
    route: { name: 'practice.kanji' }
  },
  {
    title: 'Hiragana',
    icon: 'groups',
    route: { name: 'practice.hiragana' }
  },
  {
    title: 'Katakana',
    icon: 'share',
    route: { name: 'practice.katakana' }
  },
  {
    title: 'Pronunciation',
    icon: 'phone',
    route: { name: 'practice.pronunciation' }
  }
]

const JlptLinks: EssentialLinkProps[] = [
  {
    title: 'N5',
    icon: 'lock',
    route: { name: 'practice.jlpt.n5' }
  },
  {
    title: 'N4',
    icon: 'groups',
    route: { name: 'practice.jlpt.n4' }
  },
  {
    title: 'N3',
    icon: 'share',
    route: { name: 'practice.jlpt.n3' }
  },
  {
    title: 'N2',
    icon: 'phone',
    route: { name: 'practice.jlpt.n2' }
  },
  {
    title: 'N1',
    icon: 'paid',
    route: { name: 'practice.jlpt.n1' }
  }
]

const referenceLinks: EssentialLinkProps[] = [
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.reference.pages.phrase_book'),
    icon: 'menu_book',
    route: { name: 'reference.phrasebook' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.reference.pages.grammar'),
    icon: 'comment_bank',
    route: { name: 'reference.grammar' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.reference.pages.numbers'),
    icon: 'pin',
    route: { name: 'reference.numbers' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.reference.pages.dates_times'),
    icon: 'calendar_month',
    route: { name: 'reference.datetime' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.reference.pages.idioms'),
    icon: 'fact_check',
    route: { name: 'reference.idioms' }
  }
]

const moreReferenceLinks: EssentialLinkProps[] = [
  {
    title: 'Idioms',
    icon: 'fact_check',
    route: { name: 'reference.idioms' }
  },
  {
    title: 'Calendar',
    icon: 'store',
    route: { name: 'reference.calendar' }
  }
]

const personalLinks: EssentialLinkProps[] = [
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.achievements'),
    icon: 'emoji_events',
    route: { name: 'achievements' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.account'),
    icon: 'account_circle',
    route: { name: 'account' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.help'),
    icon: 'help_outline',
    route: { name: 'help' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.contact'),
    icon: 'contact_support',
    route: { name: 'contact' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.sign_out'),
    icon: 'logout',
    route: { name: 'signout' },
    route_requirement: { auth_required: true }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.personal.pages.debug'),
    icon: 'bug_report',
    route: { name: 'debug' }
  }
]

const settingsLinks: EssentialLinkProps[] = [
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.settings.pages.appearance'),
    icon: 'work',
    route: { name: 'settings.appearance' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.settings.pages.offline_data'),
    icon: 'face',
    route: { name: 'settings.offline' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.settings.pages.progress'),
    icon: 'add_shopping_cart',
    route: { name: 'settings.progress' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.settings.pages.search_bar'),
    icon: 'thumb_up_off_alt',
    route: { name: 'settings.search' }
  },
  {
    title: $i18n.t('MainLayout.nav_drawer.categories.settings.pages.notifications'),
    icon: 'touch_app',
    route: { name: 'settings.notifications' }
  }
]

function drawerModeChange (state: boolean) {
  appState.value.drawerIsOverlay = !state
}

</script>
