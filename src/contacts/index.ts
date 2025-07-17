import {Base} from '../base'
import {ContactIndexResponse, ContactData, ListParams} from './types'

const resourceName = 'contacts'

export class Contacts extends Base {
    getContacts(params: ListParams) {
        return this.request<ContactIndexResponse>(`${resourceName}`, {
            params
        })
    }

    createContact(data: ContactData) {
        return this.request<ContactIndexResponse>(`${resourceName}`, {
            method: 'post',
            data
        })
    }

    updateContact(contactId: string, data: ContactData) {
        return this.request<ContactIndexResponse>(`${resourceName}/${contactId}`, {
            method: 'put',
            data
        })
    }
}
