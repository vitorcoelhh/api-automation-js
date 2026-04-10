const { expect } = require('chai');
const api = require('../support/apiClient');

describe('Users API', () => {
  it('should list users successfully', async () => {
    const response = await api
      .get('/users')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
    expect(response.body[0]).to.include.all.keys('id', 'name', 'username', 'email');
  });

  it('should return a specific user by id', async () => {
    const response = await api
      .get('/users/1')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.be.an('object');
    expect(response.body.id).to.equal(1);
    expect(response.body).to.include.all.keys('id', 'name', 'username', 'email');
  });

  it('should filter posts by userId', async () => {
    const response = await api
      .get('/posts?userId=1')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
    response.body.forEach((post) => {
      expect(post.userId).to.equal(1);
    });
  });
});
