import {Base} from '../base'
import {TemplateIndexResponse} from './types'

const resourceName = 'templates'

export class Templates extends Base {
    getTemplates() {
        return this.request<TemplateIndexResponse>(`${resourceName}`)
    }
}
