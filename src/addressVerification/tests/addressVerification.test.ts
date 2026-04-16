import request from 'supertest';
import { faker } from '@faker-js/faker';
import {
  endpoints,
  requestBodyGenerators,
  sampleResponseGenerators,
} from '../api/addressVerificationApiData';
import dotenv from 'dotenv';

dotenv.config();

// Ensure BASE_URL is defined
const BASE_URL = process.env.BASE_URL;
if (!BASE_URL) {
  throw new Error('BASE_URL is not defined in the environment variables.');
}

describe('Dynamic API Tests', () => {
  test('[TRC20][Positive] Validate TRC20 address with valid input', async () => {
    const requestBody = requestBodyGenerators.generateTRC20Address(
      process.env.VALID_TRX_ADDRESS || 'default_trx_address'
    );
    const expectedResponse = sampleResponseGenerators.generateValidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.validateAddress)
      .send(requestBody);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expectedResponse);
  });

  test('[TRC20][Negative] Validate TRC20 address with invalid format', async () => {
    const requestBody = requestBodyGenerators.generateTRC20Address(
      faker.string.alphanumeric(34)
    );
    const expectedResponse = sampleResponseGenerators.generateInvalidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.validateAddress)
      .send(requestBody);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expectedResponse);
  });

  test('[BTC][Positive] Validate BTC address with valid input', async () => {
    const requestBody = requestBodyGenerators.generateBTCAddress(
      process.env.VALID_BTC_ADDRESS || 'default_btc_address'
    );
    const expectedResponse = sampleResponseGenerators.generateValidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.validateAddress)
      .send(requestBody);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expectedResponse);
  });

  test('[BTC][Negative] Validate BTC address with invalid format', async () => {
    const requestBody = requestBodyGenerators.generateBTCAddress(
      faker.string.alphanumeric(26)
    );
    const expectedResponse = sampleResponseGenerators.generateInvalidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.validateAddress)
      .send(requestBody);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expectedResponse);
  });
});
