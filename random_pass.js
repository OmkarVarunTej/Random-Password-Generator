const passwordLength = 12;
const includesUppercase = true;
const includesLowercase = true;
const includesNumbers = true;
const includesSpecialChars = true;


function generatePassword(length, includesUppercase, includesLowercase, includesNumbers, includesSpecialChars) {
    const LowerChars = "abcdefghijklmnopqrstuvwxyz";
    const UpperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const Numbers = "0123456789";
    const SpecialChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let allowedChars = "";
    let password = "";

    allowedChars += includesLowercase ? LowerChars : "";
    allowedChars += includesUppercase ? UpperChars : "";
    allowedChars += includesNumbers ? Numbers : "";
    allowedChars += includesSpecialChars ? SpecialChars : "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    return password;
}

function displayGeneratedPassword() {
    const newPassword = generatePassword(passwordLength, includesUppercase, includesLowercase, includesNumbers, includesSpecialChars);
    console.log("Generated Password:", newPassword);
    document.getElementById("passwordDisplay").textContent = newPassword;
}


