import { Subject } from 'rxjs'
import { BroadcastMessage } from '@/types'

export const enum BROADCAST_CHANNELS {
  LIEBIAOS = 'liebiaos',
  TAGS = 'tags',
 }

export class BroadcasterService {
  private liebiaosBroadcaster = new BroadcastChannel(BROADCAST_CHANNELS.LIEBIAOS)
  private tagsBroadcaster = new BroadcastChannel(BROADCAST_CHANNELS.TAGS)

  public liebiaosBroadcastReceiver = new Subject<BroadcastMessage>()
  public tagsBroadcasterReceiver = new Subject<BroadcastMessage>()

  constructor () {
    this.liebiaosBroadcaster.onmessage = (event) => {
      this.liebiaosBroadcastReceiver.next({
        timestamp: event.timeStamp
      })
    }
    this.tagsBroadcaster.onmessage = (event) => {
      this.tagsBroadcasterReceiver.next({
        timestamp: event.timeStamp
      })
    }
  }

  public broadcastMessage (channel: BROADCAST_CHANNELS, message: BroadcastMessage) {
    switch (channel) {
      case BROADCAST_CHANNELS.LIEBIAOS:
        this.liebiaosBroadcaster.postMessage(message)
        break
      case BROADCAST_CHANNELS.TAGS:
        this.tagsBroadcaster.postMessage(message)
        break
      default:
        break
    }
  }
}
