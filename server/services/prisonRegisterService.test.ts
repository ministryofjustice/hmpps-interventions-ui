import nock from 'nock'
import secureChildAgency from '../../testutils/factories/secureChildAgency'
import config from '../config'
import PrisonRegisterService from './prisonRegisterService'

describe('PrisonRegisterService', () => {
  afterEach(() => {
    nock.cleanAll()
    jest.restoreAllMocks()
  })

  it('gets active secure children agencies from the prison register with the supplied token', async () => {
    const url = 'http://prison-register.test'
    jest.replaceProperty(config.apis.prisonRegister, 'url', url)
    const agencies = secureChildAgency.build()
    nock(url)
      .get('/api/agencies/type/SCH')
      .query({ activeOnly: 'true' })
      .matchHeader('authorization', 'Bearer test-token')
      .reply(200, agencies)

    await expect(new PrisonRegisterService().getSecureChildrenAgencies('test-token')).resolves.toEqual(agencies)
  })
})
