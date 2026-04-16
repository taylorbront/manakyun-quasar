import { File } from 'cordova/@awesome-cordova-plugins/file'
// https://github.com/apache/cordova-plugin-file
// import { ROUTES } from '@/router/routes'
import { Platform } from 'quasar'

export class FileService {
  public testAudio = ''

  public helloThere (): void {
    if (Platform.is.cordova) {
      // File.dataDirectory = file:///data/user/0/org.cordova.quasar.app/files/
      console.log(File.dataDirectory)
    } else {
      /*
      fetch(this.testAudio).then((response: Response) => {
        console.log(response)
      })
      */
    }
  }

  // /www/helloworld.json
  public fileExists (filePathName: string): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      window.resolveLocalFileSystemURL(filePathName, (filething) => {
        (filething as any).file((handle: any) => {
          resolve(true)
        }, (err: any) => reject(err))
      }, (err) => reject(err))
    })
  }

  public readFile (filePathName: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      window.resolveLocalFileSystemURL(filePathName, (fileEntryThing) => {
        (fileEntryThing as any).file((fileHandle: any) => {
          const reader = new FileReader() // Create a file reader
          reader.onloadend = function (e) {
            if (reader.result) resolve(reader.result.toString())
            else return reject('Reading failed')
          }
          reader.readAsText(fileHandle) // Read the file in as a text file
        }, (err: any) => reject(err))
      }, (err) => reject(err))
    })
  }

  public deleteFile (filePathName: string): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      window.resolveLocalFileSystemURL(filePathName, (filething) => {
        filething.remove(() => {
          resolve(true)
        }, (err: any) => reject(err))
      }, (err) => reject(err))
    })
  }

  public listDir (path: string): void {
    window.resolveLocalFileSystemURL(path,
      function (fileSystem) {
        if (fileSystem) {
          const reader = (fileSystem as any).createReader()
          reader.readEntries(
            function (entries: unknown) {
              console.log(entries)
            },
            function (err: unknown) {
              console.error(err)
            }
          )
        }
      }, function (err) {
        console.error(err)
      }
    )
  }
}
