export function load(){return JSON.parse(localStorage.getItem('pomodoro')||'{"work":25}');}export function save(v){localStorage.setItem('pomodoro',JSON.stringify(v));}
