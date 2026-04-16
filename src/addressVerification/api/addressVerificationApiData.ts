import { faker } from '@faker-js/faker';

export const endpoints = {
  validateAddress: '/api/v2/address/validate',
};

// Utility functions for generating request bodies
export const requestBodyGenerators = {
  generateTRC20Address: (address: string) => ({
    network: 'TRC20',
    address,
  }),
  generateBTCAddress: (address: string) => ({
    network: 'BITCOIN',
    address,
  }),
  generateUnsupportedNetwork: (address: string) => ({
    network: faker.string.alpha(8), // Random unsupported network
    address,
  }),
};

// Utility functions for expected responses
export const sampleResponseGenerators = {
  generateValidResponse: (message: string = 'address verified', result: boolean = true) => ({
    status: true,
    message,
    result,
  }),
  generateInvalidResponse: (message: string = 'address not verified', result: boolean = false) => ({
    status: true,
    message,
    result,
  }),
  generateUnsupportedNetworkResponse: (message: string = 'unsupported network') => ({
    status: false,
    message,
    result: false,
  }),
};

// Predefined request bodies
export const requestBodies = {
  validTRC20: requestBodyGenerators.generateTRC20Address('TLGuoCeM2CHrH61QwJ6AHhW1yjfbgg5QNW'),
  invalidTRC20Format: requestBodyGenerators.generateTRC20Address(faker.string.alpha(34)), // Corrected usage
  validBTC: requestBodyGenerators.generateBTCAddress('113fBiCZ5g85EUCguw5DLBvr3TcXoTACzR'),
  invalidBTCFormat: requestBodyGenerators.generateBTCAddress(faker.string.alpha(26)), // Corrected usage
  emptyBTCAddress: requestBodyGenerators.generateBTCAddress(''),
  unsupportedNetwork: requestBodyGenerators.generateUnsupportedNetwork('113fBiCZ5g85EUCguw5DLBvr3TcXoTACzR'),
  addressStartsWithSpace: requestBodyGenerators.generateBTCAddress(` ${faker.string.alpha(26)}`), // Space-prefixed address
};

// Predefined sample responses
export const sampleResponses = {
  validTRC20: sampleResponseGenerators.generateValidResponse(),
  invalidTRC20Format: sampleResponseGenerators.generateInvalidResponse(),
  validBTC: sampleResponseGenerators.generateValidResponse(),
  invalidBTCFormat: sampleResponseGenerators.generateInvalidResponse(),
  emptyBTCAddress: sampleResponseGenerators.generateInvalidResponse(),
  unsupportedNetwork: sampleResponseGenerators.generateUnsupportedNetworkResponse(),
  addressStartsWithSpace: sampleResponseGenerators.generateInvalidResponse(),
};
