const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const secondScreen = document.getElementById("secondScreen");
const backBtn = document.getElementById("backBtn");
const okBtn = document.getElementById("okBtn");

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

let pieces = [];
let running = false;
let raf;

/* Lock scroll initially */
document.body.style.overflowY = "hidden";

function resize(){
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
}
window.addEventListener("resize", resize);
resize();

/* NO button dodges */
noBtn.addEventListener("mouseover", ()=>{
  const x = Math.random()*220 - 110;
  const y = Math.random()*70 - 35;
  noBtn.style.transform = `translate(${x}px,${y}px)`;
});

/* Confetti */
function makeConfetti(count=240){
  const colors = ["#7c3aed","#c084fc","#ff2d6f","#ffd1dc","#ffffff"];
  pieces = Array.from({length:count},()=>({
    x:Math.random()*innerWidth,
    y:-20,
    w:6+Math.random()*8,
    h:6+Math.random()*12,
    c:colors[Math.floor(Math.random()*colors.length)],
    vx:-2+Math.random()*4,
    vy:2+Math.random()*5,
    r:Math.random()*Math.PI
  }));
}

function draw(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  pieces.forEach(p=>{
    p.x+=p.vx;
    p.y+=p.vy;
    p.vy+=0.03;
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.r);
    ctx.fillStyle=p.c;
    ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    ctx.restore();
  });
  if(pieces.some(p=>p.y<innerHeight+40)) raf=requestAnimationFrame(draw);
  else stop();
}

function start(){
  if(running) return;
  running=true;
  canvas.style.display="block";
  makeConfetti();
  draw();
}

function stop(){
  running=false;
  cancelAnimationFrame(raf);
  canvas.style.display="none";
}

/* YES = unlock scroll + second screen */
yesBtn.addEventListener("click", ()=>{
  question.textContent="YAY Crybaby!! 💜";
  yesBtn.style.display="none";
  noBtn.style.display="none";

  secondScreen.classList.remove("hidden");

  /* ✅ enable scrolling after YES */
  document.body.style.overflowY = "auto";

  start();
});

/* Replay = lock scroll again */
backBtn.addEventListener("click", ()=>{
  question.textContent="Will you be my Valentine?";
  yesBtn.style.display="inline-block";
  noBtn.style.display="inline-block";
  noBtn.style.transform="translate(0,0)";

  secondScreen.classList.add("hidden");

  document.body.style.overflowY = "hidden";
});

/* Extra confetti */
okBtn.addEventListener("click", start);
