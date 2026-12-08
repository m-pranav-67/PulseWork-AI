import mongoose from 'mongoose';
import request from 'supertest';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import app from '../app.js';

dotenv.config({ quiet: true });

beforeAll(async () => {
  await connectDB();
}, 30000);

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Auth API Testing', () => {
  const uniqueEmail = `testuser_${Date.now()}@example.com`;
  const testUser = {
    name: 'Test Vendor',
    email: uniqueEmail,
    password: 'password123',
  };
  let authCookie;

  test('POST /api/auth/register - register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe(uniqueEmail);
  });

  test('POST /api/auth/register - reject duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/register - reject missing fields', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Incomplete' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/login - login with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: uniqueEmail,
        password: 'password123',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.headers['set-cookie']).toBeDefined();
    authCookie = res.headers['set-cookie'];
  });

  test('POST /api/auth/login - reject invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: uniqueEmail,
        password: 'wrongpassword',
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/auth/me - get current user when authenticated', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Cookie', authCookie);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.email).toBe(uniqueEmail);
  });

  test('GET /api/auth/me - reject unauthenticated request', async () => {
    const res = await request(app).get('/api/auth/me');

    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/logout - logout user', async () => {
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Cookie', authCookie);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
