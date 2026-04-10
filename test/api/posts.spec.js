const { expect } = require('chai');
const api = require('../support/apiClient');

describe('Posts API', () => {
  it('should list posts successfully', async () => {
    const response = await api
      .get('/posts')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.be.an('array');
    expect(response.body.length).to.be.greaterThan(0);
    expect(response.body[0]).to.include.all.keys('userId', 'id', 'title', 'body');
  });

  it('should return a specific post by id', async () => {
    const response = await api
      .get('/posts/1')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.be.an('object');
    expect(response.body.id).to.equal(1);
    expect(response.body).to.include.all.keys('userId', 'id', 'title', 'body');
  });

  it('should create a new post successfully', async () => {
    const payload = {
      title: 'QA Automation Portfolio',
      body: 'API test created with SuperTest',
      userId: 1
    };

    const response = await api
      .post('/posts')
      .send(payload)
      .set('Content-Type', 'application/json; charset=UTF-8')
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).to.include({
      title: payload.title,
      body: payload.body,
      userId: payload.userId
    });
    expect(response.body.id).to.exist;
  });

  it('should update a post successfully', async () => {
    const payload = {
      id: 1,
      title: 'Updated title',
      body: 'Updated body',
      userId: 1
    };

    const response = await api
      .put('/posts/1')
      .send(payload)
      .set('Content-Type', 'application/json; charset=UTF-8')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).to.deep.equal(payload);
  });

  it('should partially update a post successfully', async () => {
    const payload = {
      title: 'Patched title'
    };

    const response = await api
      .patch('/posts/1')
      .send(payload)
      .set('Content-Type', 'application/json; charset=UTF-8')
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body.title).to.equal(payload.title);
    expect(response.body.id).to.equal(1);
  });

  it('should delete a post successfully', async () => {
    await api
      .delete('/posts/1')
      .expect(200);
  });
});
