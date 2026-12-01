// ### Objective:

// Write JavaScript code that provides clothing advice based on the current temperature. This exercise will help you learn how to use different types of conditional statements effectively.

// ## Tasks:

//  1.  Define a variable temperature and set it to any integer to represent the temperature in degrees Celsius.
        let temperature = 14;

//  2.  Use if/else to advise wearing a coat if the temperature is below 15 degrees.
        if (temperature < 15) {
            console.log('Take a coat.');
        } else {
            console.log('Do nothing.');
        }

//  3.  Use if/else if/else to give advice based on three temperature ranges:
        temperature = 30;
//      *   Below 15 degrees: suggest a coat.
//      *   Between 15 and 25 degrees: suggest a sweater.
//      *   Above 25 degrees: suggest a t-shirt.
        if (temperature < 15) {
            console.log('Take a coat.');
        } else if (temperature >= 15 && temperature < 25) {
            console.log('Wear a sweater.');
        } else if (temperature >= 25) {
            console.log('Wear a t-shirt.');
        } else {
            console.log('Do nothing');
        } // This last check is redundant.

//  4.  Use a switch statement to provide advice based on specific temperatures (just a few for example): 10, 20, and 30 degrees.
        switch (temperature) {
            case 10:
                console.log('Take a coat.');
                break;
            case 20:
                console.log('Wear a sweater.');
                break;
            case 30:
                console.log('Wear a t-shirt.');
                break;
            default:
                console.log('Do nothing');
        }

//  5.  Print the results for each task to the console.

// Play with different values for temperature and different scenarios!