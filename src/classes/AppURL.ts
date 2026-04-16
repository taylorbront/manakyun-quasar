export class AppURL {
  public static BASE_URL = process.env.API ?? ''
  public fullURL = ''
  public relativeURL = ''
  public isFile = false
  public fileName = ''

  constructor (url: string, isRelative = true, fileName?: string) {
    if (isRelative) {
      this.relativeURL = url
      this.fullURL = AppURL.BASE_URL.concat(this.removeSlashes(url))
    } else {
      this.fullURL = url
      this.relativeURL = this.removeBaseURL(url)
    }
    if (fileName) this.fileName = fileName
  }

  removeBaseURL (str: string): string {
    return str.replace(AppURL.BASE_URL, '')
  }

  removeSlashes (str: string): string {
    return (str.replace(/\/+$/, '')).replace(/^\/+/, '')
  }

  isEmpty (): boolean {
    return !(this.relativeURL.length > 0)
  }
}
