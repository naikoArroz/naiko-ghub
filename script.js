const lines = [

    "[ <span class= 'boot-ok'>OK</span> ] initializing system.naiko-gamehub... ",
    "[ <span class= 'boot-ok'>OK</span> ] loading memory modules (67TB)... ",
    "[ <span class= 'boot-ok'>OK</span> ] feeding bob... ",
    "[ <span class= 'boot-ok'>OK</span> ] fetching user_profile: naiko... ",
    "> starting interface..."
    
];

const terminal = document.getElementById('terminal-lines')
const loader = document.getElementById('loader')

lines.forEach((text, index) => {

    setTimeout(() => {
    const p = document.createElement('p');
    p.className = 'boot-line'
    p.innerHTML = text;
    terminal.appendChild(p)

}, index * 350);
});

setTimeout(() => {
    loader.classList.add('hidden')
}, lines.length * 350 + 500);