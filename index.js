const body = document.body;
const baseURL =  'https://www.thecolorapi.com/';
const userChoice = document.createElement('div');

userChoice.innerHTML = `<input type='color' />`;
const colorScheme = document.createElement('select');

let options = 'monochrome monochrome-dark monochrome-light analogic complement analogic-complement triad quad';
const optionsArray = options.split(' ');

for(const option of optionsArray){
    const captalized = option[0].toUpperCase() + option.slice(1);
    colorScheme.innerHTML += `<option value='${option}'>${captalized}</option>`;
}

userChoice.append(colorScheme);
body.append(userChoice);

const input = document.querySelector('input');
const btn = document.createElement('button');
const container = document.createElement('div');

btn.textContent = 'Get Color Scheme';
userChoice.append(btn);
body.append(container);

btn.addEventListener('click', () => {
    const currentColor = input.value;
    fetch(`${baseURL}scheme?hex=${currentColor.slice(1)}&mode=${colorScheme.value}&count=6`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const colors = data.colors;
            console.log(colors);
            for(const color of colors){
                container.innerHTML += `<p>${color.hex.value}</p>`;
            }
        });
})



