const request = require('supertest');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');

const User = require('../models/User');
const userRouter = require('../routes/user');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'testing-only-secret',
  resave: false,
  saveUninitialized: false
}));

app.use('/user', userRouter);

describe('User Authentication Tests', () => {

  async function createUser(role = 'Passenger') {
    return User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: await bcrypt.hash('TestPassword123', 10),
      role
    });
  }

  test('Rejects an unknown user', async () => {
    const response = await request(app)
      .post('/user/login')
      .type('form')
      .send({
        email: 'unknown@example.com',
        password: 'TestPassword123'
      });

    expect(response.status).toBe(401);
  });

  test('Rejects an incorrect password', async () => {
    await createUser();

    const response = await request(app)
      .post('/user/login')
      .type('form')
      .send({
        email: 'test@example.com',
        password: 'wrongpassword'
      });

    expect(response.status).toBe(401);
  });

  test.each([
    ['Admin', '/admin'],
    ['Passenger', '/passenger'],
    ['Train Operator', '/train-operator'],
    ['Station Manager', '/station-manager']
  ])('Redirects %s to the correct dashboard',
    async (role, destination) => {

      await createUser(role);

      const response = await request(app)
        .post('/user/login')
        .type('form')
        .send({
          email: 'test@example.com',
          password: 'TestPassword123'
        });

      expect(response.status).toBe(302);
      expect(response.headers.location).toBe(destination);
  });

  test('Handles database errors', async () => {
    const spy = jest.spyOn(User, 'findOne')
      .mockRejectedValueOnce(new Error('Test database error'));

    try {
      const response = await request(app)
        .post('/user/login')
        .type('form')
        .send({
          email: 'test@example.com',
          password: 'TestPassword123'
        });

      expect(response.status).toBe(500);
    } finally {
      spy.mockRestore();
    }
  });
});