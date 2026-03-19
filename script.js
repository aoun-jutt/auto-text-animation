const containerEl = document.querySelector(".container");

const careers = [
    "Web Developer",
    "Freelancer",
    "Programmer"
];

let careerIndex = 0;
let characterIndex = 0;

updateText();

function updateText() {
    characterIndex++;

    containerEl.innerHTML = `<h1>I Am A ${careers[careerIndex].slice(0, characterIndex)}</h1>`;

    if (characterIndex === careers[careerIndex].length) {
        setTimeout(() => {
            characterIndex = 0;
            careerIndex++;
            if (careerIndex === careers.length) {
                careerIndex = 0;
            }
        }, 1000);
    }

    setTimeout(updateText, 200);
}