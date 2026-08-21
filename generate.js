const allCharacters = [
    ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    ..."~`!@#$%^&*()_-+={}[],|:;<>.?/"
];
const justAlphaNum = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"];
const mostCommonSymbols = [..."!@#$%-*"];

const outputOne = document.getElementById("output-one");
const passGenerator = document.getElementById("pass-generator");

function getRandomCharacter(characters) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
}
function randPass() {
    const length = Number(document.querySelector('input[name="password-length"]:checked').value);
    const specialCharacterChoice = document.querySelector(
        'input[name="password-special-characters"]:checked'
    ).value;
    let characters = justAlphaNum;

    if (specialCharacterChoice === "common") {
        characters = [...justAlphaNum, ...mostCommonSymbols];
    } else if (specialCharacterChoice === "any") {
        characters = allCharacters;
    }
    let password = "";
    for (let index = 0; index < length; index += 1) {
        password += getRandomCharacter(characters);
    }
    outputOne.textContent = password;
}

passGenerator.addEventListener("click", randPass);
outputOne.addEventListener("click", async function copyPassword() {
    try {
        await navigator.clipboard.writeText(outputOne.textContent);
        alert("Text copied to clipboard!");
    } catch (error) {
        console.error("Failed to copy text:", error);
        alert("Failed to copy text to clipboard!");
    }
});


