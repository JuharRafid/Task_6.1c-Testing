// Import Chai's expect assertion.
const expect = require('chai').expect;

// Import request so we can send HTTP requests
// to our running Express server.
const request = require('request');


// Group our REST API tests.
describe('Square Calculator REST API Tests', function () {

    // Our Express application runs on port 3000.
    const baseUrl = 'http://localhost:3000';


    // Test 4: Valid REST API request
    it('should return status 200 and the correct square for a valid number', function (done) {

        request.get(
            `${baseUrl}/square?num=6`,
            function (error, response, body) {

                expect(error).to.equal(null);

                expect(response.statusCode).to.equal(200);

                expect(body).to.include('36');

                done();
            }
        );

    });


    // Test 5: Missing parameter
    it('should return status 400 when the number parameter is missing', function (done) {

        request.get(
            `${baseUrl}/square`,
            function (error, response, body) {

                expect(error).to.equal(null);

                expect(response.statusCode).to.equal(400);

                expect(body).to.include('valid number');

                done();
            }
        );

    });


    // Test 6: Invalid input
    it('should return status 400 for non-numeric input', function (done) {

        request.get(
            `${baseUrl}/square?num=hello`,
            function (error, response, body) {

                expect(error).to.equal(null);

                expect(response.statusCode).to.equal(400);

                expect(body).to.include('valid number');

                done();
            }
        );

    });


    // Test 7: Decimal edge case
    it('should correctly calculate the square of a decimal number', function (done) {

        request.get(
            `${baseUrl}/square?num=2.5`,
            function (error, response, body) {

                expect(error).to.equal(null);

                expect(response.statusCode).to.equal(200);

                expect(body).to.include('6.25');

                done();
            }
        );

    });

});