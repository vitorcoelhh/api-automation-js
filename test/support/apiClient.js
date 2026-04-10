const request = require('supertest');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

module.exports = request(BASE_URL);
