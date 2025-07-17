import {Base} from '../base'
import {SendSmsDryResponse, SendSmsMessage, SendSmsOptions, SendSmsResponse} from './types'

const resourceName = 'sms'

export class Sms extends Base {
    sendSms(messages: Array<SendSmsMessage>, options: SendSmsOptions = {}) {
        return this.request<SendSmsResponse>(`${resourceName}`, {
            method: 'POST',
            data: {
                ...options,
                messages,
            }
        })
    }

    sendSmsDry(messages: Array<SendSmsMessage>, options: SendSmsOptions = {}) {
        return this.request<SendSmsDryResponse>(`${resourceName}/dry`, {
            method: 'POST',
            data: {
                ...options,
                messages,
            }
        })
    }
}
