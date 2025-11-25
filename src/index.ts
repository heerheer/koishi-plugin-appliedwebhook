import { Context, Schema } from 'koishi'

import { } from '@koishijs/plugin-server'

import {JobFinishPayload} from './types'

export const name = 'appliedwebhook'
export const inject = {
  required: ["server"]
}



export interface Config {
    path: string,
    target?: string[],
}

export const Config: Schema<Config> = Schema.object({
  path: Schema.string()
  .description('The path for the webhook endpoint')
  .default('/awh'),
  target: 
  Schema.array(String).
  default([])
  .description('The target channels to send event messages to'),
})

export function apply(ctx: Context, config: Config) {
  // write your plugin here
  ctx.server['post'](config.path, ({ request, body,status }) => {

    //@ts-ignore
    const data = request.body as JobFinishPayload

    ctx.logger.debug(`[AWH] 收到POST请求: ${JSON.stringify(data)}`)

    for (const channelId of config.target || []) {
      ctx.bots.forEach(async bot => {

        await bot.sendMessage(channelId, 
          `${data.playerName}的${data.amount}个${data.itemId}耗时${data.durationMs/60000}分钟终于合成完了!`)
      
      })
    }

    body = { status: 'ok' }
    status = 200
    return body
  })
}
