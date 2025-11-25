import { Context, Schema } from 'koishi'
import { } from '@koishijs/plugin-server'
import {JobFinishPayload} from './types'

export const name = 'appliedwebhook'
export const inject = {
  required: ["server"]
}



export interface Config {
    path: string
}

export const Config: Schema<Config> = Schema.object({
  path: Schema.string()
  .description('The path for the webhook endpoint')
  .default('/awh'),
})

export function apply(ctx: Context, config: Config) {
  // write your plugin here
  ctx.server['post'](config.path, ({ res, body }) => {
    ctx.logger.info(`[AWH] 收到POST请求: ${JSON.stringify(body)}`)
    body = { status: 'ok' }
    res.end(JSON.stringify(body))
  })
}
