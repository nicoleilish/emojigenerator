const btnEl = document.getElementById('btn');
const emojiNameEl = document.getElementById('emoji-name');
const emoji = [];
async function getEmoji() { let response = await fetch ( 'https://emoji-api.com/emojis?access_key=5b6e91586dab45caf7558b7f3730f6a52cdd1798');
    let data = await response.json();
    for (let i = 0; i < 1500; i++) {
         emoji.push({emojiName: data[i].character, emojiCode: data[i].unicodeName});
    }
}
getEmoji();
btnEl.addEventListener('click', () => {
       if (emoji.length === 0) {
        emojiNameEl.innerText = "Loading emojis...";
        return;
    }
const randomNum = Math.floor(Math.random()*emoji.length);
 btnEl.innerText = emoji[randomNum].emojiName;

    emojiNameEl.innerText =
        `Emoji Name: ${emoji[randomNum].emojiCode}`;
});