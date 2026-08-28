let main = document.getElementById("main");
let arr = [
  `"ichigo.jpg" alt=""> `,
  `"Zero.jpg" alt="">`,
  `"NARUTO.jpg" alt="">`,
  `"luffy.jpg" alt="">`,
  `"Yhwach.jpg" alt="">`,
  `"goku.jpg" alt="">`,
  `"Edward.jpg" alt="">`,
  `"okabe.jpg" alt="">`,
  `"aizen.jpg" alt="">`,
  `"asta.jpg" alt="">`,
];
let s = " ";
for (let i = 1; i <= 65; i++) {
  let r = Math.floor(Math.random() * arr.length);
  s += `<div class="card"><img src=${arr[r]}</div>`;
}
main.innerHTML = s;
