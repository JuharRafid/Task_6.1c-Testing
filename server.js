// Import Express so we can create our web server.
const express = require('express');

// Import the path module for working with file paths.
const path = require('path');

// Import our square calculation function.
const { square } = require('./utils/calculator');

// Create the Express application.
const app = express();

// Use the environment port if available,
// otherwise run the application on port 3000.
const PORT = process.env.PORT || 3000;

// Serve files such as index.html from the public folder.
app.use(express.static(path.join(__dirname, 'public')));


// REST API endpoint for calculating the square of a number.
//
// Example:
// http://localhost:3000/square?num=5
app.get('/square', (req, res) => {

    // Read the num parameter from the URL.
    const num = parseFloat(req.query.num);

    // Check whether the number is missing or invalid.
    if (isNaN(num)) {
        return res.status(400).send(
            'Error: Please provide a valid number.'
        );
    }

    // Call our calculation function.
    const result = square(num);

    // Return the result to the user.
    res.status(200).send(
        `The square of ${num} is: ${result}`
    );
});


// Start the Express server.
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});