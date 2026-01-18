import { envConfig } from '@repo/api/utils/constants/envConfig'

import { createAxiosInstance } from '../utils/helpers/createAxiosInstance.ts'

export const clientInstance = createAxiosInstance({
  baseURL: envConfig.API_ENDPOINT,
})
