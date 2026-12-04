const request = require('supertest');
const express = require('express');
const session = require('express-session');

const Train = require('../models/train');
const adminRouter = require('../routes/admin');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'testing-only-secret',
  resave: false,
  saveUninitialized: false
}));

// Simulate authenticated users for testing only
app.use((req, res, next) => {
  const role = req.headers['x-test-role'];

  if (role) {
    req.session.user = {
      id: 'test-user',
      role
    };
  }

  next();
});

app.use('/admin', adminRouter);

describe('Train Management - Black Box Testing', () => {

  const trainData = {
    train_no: 'TEST001',
    origin: 'Riyadh',
    destination: 'Dammam',
    departure: '08:00',
    arrival: '10:30',
    status: 'On Time'
  };

  test('Adds a train with valid data', async () => {
    const response = await request(app)
      .post('/admin/add')
      .set('x-test-role', 'Admin')
      .type('form')
      .send(trainData);

    expect(response.status).toBe(302);

    const train = await Train.findOne({
      train_no: 'TEST001'
    });

    expect(train).not.toBeNull();
    expect(train.origin).toBe('Riyadh');
    expect(train.destination).toBe('Dammam');
  });

  test('Rejects a train with a missing destination', async () => {
    const invalidData = { ...trainData };
    delete invalidData.destination;

    const response = await request(app)
      .post('/admin/add')
      .set('x-test-role', 'Admin')
      .type('form')
      .send(invalidData);

    expect(response.status).toBeGreaterThanOrEqual(400);

    expect(await Train.countDocuments()).toBe(0);
  });

  test('Rejects unauthorized passengers', async () => {
    const response = await request(app)
      .post('/admin/add')
      .set('x-test-role', 'Passenger')
      .type('form')
      .send(trainData);

    expect(response.status).toBe(403);
    expect(await Train.countDocuments()).toBe(0);
  });

  test('Rejects unauthenticated users', async () => {
    const response = await request(app)
      .post('/admin/add')
      .type('form')
      .send(trainData);

    expect(response.status).toBe(403);
    expect(await Train.countDocuments()).toBe(0);
  });
});