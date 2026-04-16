import request from 'supertest';
import {
  endpoints,
  requestBodyGenerators,
  sampleResponseGenerators,
} from '../api/internalAddressUpdateApiData';
import dotenv from 'dotenv';

dotenv.config();

// Ensure BASE_URL is defined
const BASE_URL = process.env.BASE_URL;
if (!BASE_URL) {
  throw new Error('BASE_URL is not defined in the environment variables.');
}

describe('Internal Address Update API Tests', () => {
  test('[Internal][Positive] Successfully update internal address balance', async () => {
    const requestBody = requestBodyGenerators.generateInternalAddressUpdate(
      'thor1ng3ynhpdv83wj4sc3tnt34tfgwqp6rrxaxdqv6',
      931,
      'RUNE'
    );
    const expectedResponse = sampleResponseGenerators.generateValidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.updateBalance)
      .send(requestBody);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(expectedResponse);
  });

  test('[Internal][Negative] Update balance with invalid address should fail', async () => {
    const requestBody = requestBodyGenerators.generateInvalidInternalAddress(931, 'RUNE');
    const expectedResponse = sampleResponseGenerators.generateInvalidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.updateBalance)
      .send(requestBody);

    expect(response.status).toBe(400); // Assuming 400 Bad Request for invalid address
    expect(response.body).toEqual(expectedResponse);
  });

  test('[Internal][Negative] Update balance with empty address should fail', async () => {
    const requestBody = requestBodyGenerators.generateEmptyInternalAddress(931, 'RUNE');
    const expectedResponse = sampleResponseGenerators.generateInvalidResponse();

    const response = await request(BASE_URL)
      .post(endpoints.updateBalance)
      .send(requestBody);

    expect(response.status).toBe(400); // Assuming 400 Bad Request for empty address
    expect(response.body).toEqual(expectedResponse);
  });

  test('[Internal][Negative] Update balance with missing address field should fail', async () => {
    const requestBody = requestBodyGenerators.generateMissingAddressField(931, 'RUNE');
    const expectedResponse = sampleResponseGenerators.generateValidationErrorResponse(
      'request validation failed',
      'An instance of UpdateBalanceDto has failed the validation:\n - property address has failed the following constraints: isString \n'
    );

    const response = await request(BASE_URL)
      .post(endpoints.updateBalance)
      .send(requestBody);

    expect(response.status).toBe(422); // Assuming 422 Bad Request for missing field
    expect(response.body).toEqual(expectedResponse);
  });
});
