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

describe('Project CRUD API Testing', () => {
  const testProject = {
    vendorName: 'Test Vendor',
    email: 'testvendor@example.com',
    title: 'Test Website Development',
    description: 'A website project for automated testing.',
    category: 'Web Development',
    budget: 8000,
    status: 'Open',
  };

  let createdProjectId;

  test('GET /api/projects - fetch all projects', async () => {
    const res = await request(app).get('/api/projects');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/projects - create a new project', async () => {
    const res = await request(app)
      .post('/api/projects')
      .send(testProject);

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe(testProject.title);
    createdProjectId = res.body._id;
  });

  test('POST /api/projects - reject invalid email', async () => {
    const res = await request(app)
      .post('/api/projects')
      .send({ ...testProject, email: 'invalid-email' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/projects - reject negative budget', async () => {
    const res = await request(app)
      .post('/api/projects')
      .send({ ...testProject, budget: -100 });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/projects/:id - fetch project by ID', async () => {
    const res = await request(app).get(`/api/projects/${createdProjectId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(createdProjectId);
  });

  test('GET /api/projects/:id - reject invalid ObjectId', async () => {
    const res = await request(app).get('/api/projects/invalid-id-123');

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/projects/:id - return 404 for nonexistent project ID', async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();
    const res = await request(app).get(`/api/projects/${fakeId}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('PUT /api/projects/:id - update an existing project', async () => {
    const res = await request(app)
      .put(`/api/projects/${createdProjectId}`)
      .send({
        ...testProject,
        title: 'Updated Website Development',
        budget: 12000,
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Updated Website Development');
    expect(res.body.budget).toBe(12000);
  });

  test('DELETE /api/projects/:id - delete an existing project', async () => {
    const res = await request(app).delete(`/api/projects/${createdProjectId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
