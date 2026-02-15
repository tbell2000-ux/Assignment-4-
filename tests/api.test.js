const request = require('supertest');
const app = require('../server');

describe('Bookstore API Tests', () => {

    // GET all books
    test('GET /api/books should return all books', async () => {
        const res = await request(app).get('/api/books');

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });


    // GET single book
    test('GET /api/books/:id should return a specific book', async () => {
        const res = await request(app).get('/api/books/1');

        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(1);
    });


    // GET invalid book
    test('GET /api/books/:id should return 404 for invalid id', async () => {
        const res = await request(app).get('/api/books/999');

        expect(res.statusCode).toBe(404);
    });


    // POST new book
    test('POST /api/books should create a new book', async () => {
        const newBook = {
            title: "Test Book",
            author: "Test Author",
            genre: "Test Genre",
            copiesAvailable: 10
        };

        const res = await request(app)
            .post('/api/books')
            .send(newBook);

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe("Test Book");
    });


    // PUT update book
    test('PUT /api/books/:id should update a book', async () => {
        const updatedData = {
            title: "Updated Book",
            author: "Updated Author",
            genre: "Updated Genre",
            copiesAvailable: 20
        };

        const res = await request(app)
            .put('/api/books/1')
            .send(updatedData);

        expect(res.statusCode).toBe(200);
        expect(res.body.title).toBe("Updated Book");
    });


    // PUT invalid id
    test('PUT /api/books/:id should return 404 for invalid id', async () => {
        const res = await request(app)
            .put('/api/books/999')
            .send({
                title: "Does Not Exist"
            });

        expect(res.statusCode).toBe(404);
    });


    // DELETE book
    test('DELETE /api/books/:id should delete a book', async () => {
        const res = await request(app).delete('/api/books/1');

        expect(res.statusCode).toBe(200);
    });


    // DELETE invalid id
    test('DELETE /api/books/:id should return 404 for invalid id', async () => {
        const res = await request(app).delete('/api/books/999');

        expect(res.statusCode).toBe(404);
    });

});
