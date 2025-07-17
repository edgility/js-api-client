import {Base} from '../base'
import {AccountDetailsResponse, GetNumberSenderIdParams, GetSenderIdParams, SenderIdIndexResponse} from './types'

const resourceName = 'account'

export class Account extends Base {
    getAccount() {
        return this.request<AccountDetailsResponse>(`${resourceName}`)
    }

    getSenderIds(params?: GetSenderIdParams) {
        return this.request<SenderIdIndexResponse>(`${resourceName}/sender-ids`, {
            params
        })
    }

    getSenderIdsForNumber(number: string, params?: GetNumberSenderIdParams) {
        return this.request<SenderIdIndexResponse>(`${resourceName}/sender-ids/for/${number}`, {params})
    }
}
