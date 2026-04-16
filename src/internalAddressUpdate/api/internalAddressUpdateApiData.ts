import { faker } from '@faker-js/faker';

export const endpoints = {
  updateBalance: '/api/v2/balance/update',
};

// Utility functions for generating request bodies
export const requestBodyGenerators = {
  generateInternalAddressUpdate: (address: string, network: number, coin: string) => ({
    address,
    network,
    coin,
  }),
  generateInvalidInternalAddress: (network: number, coin: string) => ({
    address: faker.string.alphanumeric(34), // Random invalid address
    network,
    coin,
  }),
  generateEmptyInternalAddress: (network: number, coin: string) => ({
    address: '', // Empty address
    network,
    coin,
  }),
  generateMissingAddressField: (network: number, coin: string) => ({
    network,
    coin, // Omit the address field
  }),
};

// Utility functions for expected responses
export const sampleResponseGenerators = {
  generateValidResponse: (message: string = 'balance updated', status: boolean = true, result: any = null) => ({
    message,
    status,
    result,
  }),
  generateInvalidResponse: (message: string = 'ErrAddressNotExist', error: string = 'the address is not exist') => ({
    status: false,
    message,
    error,
  }),
  generateValidationErrorResponse: (message: string = 'request validation failed', error: string) => ({
    status: false,
    message,
    error,
  }),
};
