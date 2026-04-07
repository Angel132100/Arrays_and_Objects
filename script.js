// ── Intercept console.log to show output in panel ──
const output = document.getElementById('output');
const _log = console.log;
console.log = function (...args) {
    _log(...args);
    const line = document.createElement('div');
    line.textContent = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
    output.insertBefore(line, output.querySelector('.render-zone'));
};


console.log('── Warm-Up ──');


for (let i = 1; i <= 5; i++) {
    console.log(i);
}

const fruits = ['apple', 'banana', 'cherry'];

for (const fruit of fruits) {
    console.log(fruit);
}



console.log('── Section 1: Array Basics ──');


const colors = ['red', 'blue', 'green'];


console.log(colors[0]);


console.log(colors.length);



console.log('── Section 2: Mutating Arrays ──');

const nums = [10, 20, 30];


nums.push(40);

const removed = nums.pop();
console.log('Removed:', removed);


const first = nums.shift();
console.log('First was:', first);



console.log('── Section 3: forEach / map / filter ──');

const scores = [88, 72, 95, 61, 83];


scores.forEach(score => console.log(score));


const boosted = scores.map(score => score + 5);
console.log('Boosted:', boosted);


const passing = scores.filter(score => score >= 80);
console.log('Passing:', passing);



console.log('── Section 4: Objects ──');


const student = {
    name: 'Jordan',
    grade: 90,
    isEnrolled: true
};


console.log(student.name);


student.school = 'Central High';

console.log(student);



console.log('── Section 5: Arrays of Objects ──');

const students = [
    {name: 'Aaliyah', grade: 92, club: 'Robotics'},
    {name: 'Marcus', grade: 78, club: 'Chess'},
    {name: 'Priya', grade: 95, club: 'Robotics'},
    {name: 'Devon', grade: 85, club: 'Art'},
];


students.forEach(s => {
    console.log(s.name, s.grade);
});


const robotics = students.filter(s => s.club === 'Robotics');
console.log('Robotics:', robotics);



console.log('── Section 6: DOM Cards ──');


const cardList = document.getElementById('card-list');


students.forEach(s => {
    const card = document.createElement('div');
    card.className = 'card';
    card.textContent = `${s.name} — Grade: ${s.grade} — Club: ${s.club}`;
    cardList.appendChild(card);
});




const roster = students.map(s => s.name).join(', ');
console.log('Roster:', roster);

students.forEach(s => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <div class="name">${s.name}</div>
        <div class="detail">Grade: ${s.grade}</div>
        <div class="detail">Club: ${s.club}</div>
    `;

    cardList.appendChild(card);
});
