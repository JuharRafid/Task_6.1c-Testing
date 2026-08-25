// Import Chai's expect assertion.
const expect = require('chai').expect;

// Import the square function that we want to test.
const { square } = require('../utils/calculator');


// Group tests related to our calculation function.
describe('Square Calculation Function Tests', function () {


    // Test 1: Valid behaviour
    it('should correctly calculate the square of a positive number', function () {

        const result = square(5);

        expect(result).to.equal(25);

    });


    // Test 2: Edge case - negative number
    it('should correctly calculate the square of a negative number', function () {

        const result = square(-4);

        expect(result).to.equal(16);

    });


    // Test 3: Edge case - zero
    it('should return zero when the input is zero', function () {

        const result = square(0);

        expect(result).to.equal(0);

    });

});