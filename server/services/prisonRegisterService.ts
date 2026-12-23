import logger from '../../log'
import config from '../config'
import RestClient from '../data/restClient'
import Prison from '../models/prisonRegister/prison'
import SecureChildrenAgencies from '../models/prisonRegister/secureChildrenAgencies'

export default class PrisonRegisterService {
  private restClient(): RestClient {
    return new RestClient('Prison Register Client', config.apis.prisonRegister, null)
  }

  async getPrisons(): Promise<Prison[]> {
    logger.info(`Getting prisons with prison register`)
    return (await this.restClient().get({ path: '/prisons/names?active=true' })) as Prison[]
  }

  async getSecureChildrenAgencies(token: string): Promise<SecureChildrenAgencies[]> {
    logger.info('Getting secure children agencies from the prison register')
    return (await this.restClient().get({
      path: '/api/agencies/type/SCH?activeOnly=true',
      headers: { Accept: 'application/json' },
      token,
    })) as SecureChildrenAgencies[]
  }
}
