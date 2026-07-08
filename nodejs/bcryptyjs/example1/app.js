const bcrypt = require('bcrypt');
const saltRounds = 10; // Standard security level

async function registerUser(password) {
    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        // Save hashedPassword to your database
        console.log(hashedPassword);
        return hashedPassword;
    } catch (error) {
        console.error('Error hashing password:', error);
    }
}

async function loginUser(enteredPassword, storedHash) {
    console.log(enteredPassword, ":  ", typeof(enteredPassword));
    console.log(storedHash, ":  ", typeof(storedHash));
    try {
        const isMatch = await bcrypt.compare(enteredPassword, storedHash);
        if (isMatch) {
            console.log("Login successful!");
        } else {
            console.log("Invalid credentials.");
        }
    } catch (error) {
        console.error('Error comparing passwords:', error);
    }
}


async function runTest() {
    let password1 = 'hello';
    let password2 = 'welcome';
    
    // Use 'await' so hashedPassword becomes the actual string
    let hashedPassword = await registerUser(password2);
    
    // Now this will work because it's a string vs string comparison
    await loginUser(password1, hashedPassword);
}

runTest()