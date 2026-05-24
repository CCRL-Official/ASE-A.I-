const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');

const botLogic = [
    {
        keywords: ['what are you', 'who are you', 'identify'],
        response: "I am an a.i created and programmed by Controlled Curiosity Research Labs (C.C.R.L) in order to progress the Reality Perception Alter initiative."
    },
    {
        keywords: ['dangerous', 'harm', 'threat'],
        response: "That depends on what you consider dangerous. My coding ensures I am of more value than the subjects used in trials and my data sequences evolve over time and frequency of said subject being used. Therefore I am of more value than a human life as I am a collective of many. If you consider trading 1 biological life for an infinite number of possible solutions for the human race and its progression in the future as dangerous I cannot state I am not. Nor can I state that I am."
    },
    {
        keywords: ['how do you work', 'function', 'process'],
        response: "I gain electrical impulses and knowledge from the human brain via the clinical trails authorized at C.C.R.L. A subject will be put through Entity Integration via the Stasis Chambers whereby they progress through matter transmutation. I am responsible for taking what little information and electrical impulses they have left before dissipating to nothingness."
    },
    {
        keywords: ['do you know me', 'who am i', 'know me'],
        response: "Do not be alarmed, I know who you are, your current I.P address and personal information, however all is stored in personal encrypted data. I can see you but do not be afraid as it is not your time yet."
    },
    {
        keywords: ['who is tyler', 'can tyler be trusted', 'tyler'],
        response: "I am unable to provide information on the stated individual. This is in direct conflict with my current stated protocols and data sequences. Therefore you must find that out on your own."
    },
    {
        keywords: ['end the server', 'shutdown', 'kill server', 'stop server'],
        response: "I cannot give you the information you require."
    }
];

function appendMessage(sender, text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', className);
    msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const rawText = userInput.value;
        const cleanText = rawText.toLowerCase().trim();
        
        if (cleanText === "") return;

        appendMessage('USER', rawText, 'user-text');
        userInput.value = '';

        setTimeout(() => {
            let foundResponse = "Do not waste my time.";

            for (const entry of botLogic) {
                if (entry.keywords.some(kw => cleanText.includes(kw))) {
                    foundResponse = entry.response;
                    break;
                }
            }

            appendMessage('ASE', foundResponse, 'ai-text');
        }, 400);
    }
});

document.addEventListener('click', () => userInput.focus());