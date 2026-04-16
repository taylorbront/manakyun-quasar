<template>
    <div class="column justify-center items-center">
      <div class="row justify-start item-center q-ml-md">
        <p class="q-my-none text-h5">Local time: {{ localDateTime }}</p>
      </div>
      <q-btn no-caps label="Get Sanctum Token" class="btn-filled q-my-md" @click="getToken"/>
      <q-btn no-caps label="Test OmitBy" class="btn-filled negative q-my-md" @click="testOmitBy"/>
      <q-btn no-caps label="Get User Info" class="btn-filled q-my-md ui-fsize-09" />
      <q-btn no-caps label="File Test" class="btn-filled negative cool q-my-md ui-fsize-09" @click="makeFile"/>
      <div style="width: 100px; height: 50px; background-color: pink;" class="shadow-2">
        <p>hello!</p>
      </div>
    </div>
</template>

<style scoped>

</style>

<script lang="ts" setup>
import { inject, ref } from 'vue'
import { HTTP_SERVICE_KEY, AUTH_SERVICE_KEY, FILE_SERVICE_KEY } from '@/services/keys'
import { HttpService } from '@/services/http/HttpService'
import { AuthService } from '@/services/auth/AuthService'
import { FileService } from '@/services/filesys/FileService'
import { Platform } from 'quasar'
// import { storeToRefs } from 'pinia'
// import { useGlobalStore } from '@/stores/global-store'
// https://github.com/apache/cordova-plugin-file

// const globalStore = useGlobalStore()
// const { userSettings } = storeToRefs(globalStore)

const httpService = inject<HttpService>(HTTP_SERVICE_KEY)
const authService = inject<AuthService>(AUTH_SERVICE_KEY)
const fileService = inject<FileService>(FILE_SERVICE_KEY)

if (!httpService) {
  throw new Error('Service [HttpService] is missing')
}
if (!authService) {
  throw new Error('Service [AuthService] is missing')
}
if (!fileService) {
  throw new Error('Service [FileService] is missing')
}

if (Platform.is.cordova) {
  document.addEventListener('deviceready', processFiles, false)
}

// https://stackoverflow.com/questions/48336584/assets-folder-structure-in-cordova?rq=3
// https://stackoverflow.com/questions/34283600/encodingerror-when-cordova-plugin-file?rq=3

function processFiles () {
  if (!fileService) throw new Error('Service [FileService] is missing')
  const daFile = cordova.file.applicationDirectory + '/www/data/helloworld.json'
  fileService.fileExists(daFile).then((result) => console.log(`${result ? 'file exists' : 'file does not exist'}`)).catch(err => {
    console.log('file does not exist')
    console.error(err)
  })
  fileService.readFile(daFile).then((result) => console.log(result)).catch((err) => console.error(err))
  fileService.deleteFile(daFile).then((result) => console.log(result)).catch((err) => console.error(err))
  fileService.fileExists(daFile).then((result) => console.log(`${result ? 'file exists' : 'file does not exist'}`)).catch(err => {
    console.log('file does not exist')
    console.error(err)
  })
}

/*
// Doesn't work in browser
import Kuroshiro from 'kuroshiro'
import KuromojiAnalyzer from 'kuroshiro-analyzer-kuromoji'
const kuroshiro = new Kuroshiro()
kuroshiro.init(new KuromojiAnalyzer()).then(() => {
  kuroshiro.convert('感じ取れたら手を繋ごう、重なるのは人生のライン and レミリア最高！', { to: 'hiragana' }).then((result: unknown) => {
    console.log('result:')
    console.log(result)
  })
}).catch((err: unknown) => {
  console.log(err)
})
*/

const localDateTime = ref('')
setInterval(() => {
  localDateTime.value = new Date(Date.now()).toLocaleString()
}, 1000)

function onBackButton (): boolean {
  return false
}

function makeFile (): void {
  console.log('hello')
}

function getToken (): void {
  if (authService) {
    authService.fetchSanctumToken()
  }
}

function testOmitBy () {
  console.log('deleted')
}

defineExpose({
  onBackButton
})

</script>
