import { Account } from './account'
import { Templates } from './templates'
import { Sms } from './sms'
import { Contacts } from './contacts'
import { applyMixins } from './utils'
import { Base } from './base'

class ApiClient extends Base {}
interface ApiClient extends Account, Templates, Sms, Contacts {}
applyMixins(ApiClient, [Account, Templates, Sms, Contacts]);

export default ApiClient
