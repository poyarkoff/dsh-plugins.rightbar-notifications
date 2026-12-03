/**
 * Host half of rightbar-notifications.
 *
 * The browser half owns the whole feature: it reads session status and pending
 * interactions from the Client services and renders them in a right-Sidebar
 * tab. This row only declares the volatile fields the browser reads back
 * through `ctx.configForms`, because client rows carry no config of their own.
 */
import z from '@deepseek-ai/schemastery'

export const name = 'rightbar-notifications'

export const Config = z.object({
  /** Expand the right Sidebar when a Session starts waiting for the user. */
  autoOpen: z.boolean().default(true).volatile(),
  /** List Sessions whose turn finished unread. */
  showCompleted: z.boolean().default(true).volatile(),
  /** Keep the Notifications tab open when a Session is on screen. */
  pinOpen: z.boolean().default(false).volatile(),
  /** Row font size in pixels. */
  fontSize: z.number().default(14).volatile(),
  /** Row vertical padding in pixels. */
  rowPadding: z.number().default(10).volatile(),
})

export function apply() {}
