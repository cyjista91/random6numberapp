const outputElement = document.getElementById('output');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const targetLocation = document.getElementById('target-location');

generateBtn.addEventListener('click', () => {
    let randomNumber = '';
    for (let i = 0; i < 6; i++) {
        randomNumber += Math.floor(Math.random() * 10);
    }
    outputElement.value = randomNumber;
    targetLocation.textContent = randomNumber;
});

copyBtn.addEventListener('click', () => {
    const textToCopy = outputElement.value;
    if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            copyBtn.textContent = 'Skopiowano!';
            setTimeout(() => {
                copyBtn.textContent = 'Kopiuj';
            }, 2000);
        }).catch(err => {
            console.error('Nie można skopiować tekstu: ', err);
        });
    }
});
