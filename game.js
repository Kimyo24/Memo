"use strict";

const photos = Array.from({length: 10}, (_,i) => `photo-${String(i+1).padStart(2,"0")}.webp`);
const $ = id => document.getElementById(id);
const song = $("song");
const board = $("board");
let first = null, second = null, locked = false;
let pairs = 0, moves = 0, timer = null, generation = 0;

function showScreen(name) {
  for (const id of ["intro","game","victory"]) $(id).hidden = id !== name;
  window.scrollTo({top: 0, behavior: "instant"});
  const heading = name === "game" ? $("gameTitle") : name === "victory" ? $("victoryTitle") : null;
  heading?.focus({preventScroll: true});
}
function musicUi() {
  const playing = !song.paused;
  $("musicButton").setAttribute("aria-pressed", String(playing));
  $("musicButton").setAttribute("aria-label", playing ? "Metti in pausa la musica" : "Attiva la musica");
  $("musicState").textContent = playing ? "Pausa" : "Play";
}
function tryPlay() { song.play().catch(musicUi); }
$("musicButton").addEventListener("click", () => song.paused ? tryPlay() : song.pause());
song.addEventListener("play",musicUi);
song.addEventListener("pause",musicUi);
song.addEventListener("error",musicUi);

function shuffled(items) {
  const result = items.slice();
  for(let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}
function updateCounts() {
  $("pairCount").textContent = pairs;
  $("moveCount").textContent = moves;
  $("progress").setAttribute("aria-valuenow",String(pairs));
  $("progressFill").style.width = `${pairs*10}%`;
}
function clearRound() {
  generation++;
  window.clearTimeout(timer);
  first = second = null;
  locked = false;
  $("confetti").replaceChildren();
}
function createGame() {
  clearRound();
  pairs = moves = 0;
  updateCounts();
  $("status").textContent = "Scegli una carta per iniziare.";
  board.replaceChildren();
  const deck = shuffled([...photos,...photos].map(path => photos.indexOf(path)));
  deck.forEach((value,i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.photo = value;
    card.dataset.index = i+1;
    card.setAttribute("aria-label", `Carta ${i+1}, coperta`);
    card.innerHTML = `<span class="card-inner"><span class="card-cover" aria-hidden="true"><span class="card-heart">♥</span></span><span class="card-photo" aria-hidden="true"><img src="${photos[value]}" alt="" draggable="false"><span class="match-check">✓</span></span></span>`;
    card.addEventListener("click", () => flip(card));
    board.append(card);
  });
  showScreen("game");
}
function setCard(card, state) {
  const index = card.dataset.index, memory = Number(card.dataset.photo)+1;
  card.classList.toggle("is-up",state === "up");
  card.classList.toggle("is-matched",state === "matched");
  card.disabled = state !== "down";
  card.setAttribute("aria-label",state === "down" ? `Carta ${index}, coperta` : `Carta ${index}, ricordo ${memory}${state === "matched" ? ", coppia trovata" : ""}`);
}
function flip(card) {
  if (locked || card.disabled) return;
  setCard(card,"up");
  if (!first) {
    first = card;
    $("status").textContent = "Ora cerca la sua gemella.";
    return;
  }
  second = card;
  moves++;
  locked = true;
  const a = first, b = second, round = generation;
  if (a.dataset.photo === b.dataset.photo) {
    pairs++;
    setCard(a,"matched");
    setCard(b,"matched");
    updateCounts();
    $("status").textContent = pairs < 10 ? "Un altro ricordo ritrovato! ♥" : "Li hai ritrovati tutti!";
    timer = setTimeout(() => {
      if (round !== generation) return;
      first = second = null; locked = false;
      if (pairs === 10) win();
    }, pairs === 10 ? 850 : 300);
  } else {
    updateCounts();
    $("status").textContent = "Non sono uguali… riprova!";
    timer = setTimeout(() => {
      if (round !== generation) return;
      setCard(a,"down"); setCard(b,"down");
      first = second = null; locked = false;
      $("status").textContent = "Scegli altre due carte.";
    }, 850);
  }
}
function win() {
  showScreen("victory");
  const colors = ["#ffd1dc","#e6a1b5","#fff0d0","#bf769a","#f4a8ba"];
  for (let i=0;i<42;i++) {
    const heart = document.createElement("span");
    heart.className = "confetti-piece";
    heart.textContent = i%3 ? "♥" : "✦";
    const props = {"--x":`${Math.random()*100}%`,"--size":`${12+Math.random()*15}px`,"--color":colors[i%colors.length],"--delay":`${Math.random()*.9}s`,"--duration":`${3+Math.random()*3}s`,"--shift":`${Math.random()*160-80}px`,"--angle":`${Math.random()*300-150}deg`};
    Object.entries(props).forEach(([key,value])=>heart.style.setProperty(key,value));
    heart.addEventListener("animationend",()=>heart.remove());
    $("confetti").append(heart);
  }
}
$("startButton").addEventListener("click",()=> { tryPlay(); createGame(); });
$("restartButton").addEventListener("click",createGame);
$("againButton").addEventListener("click",createGame);
$("homeLink").addEventListener("click",(event)=> { event.preventDefault(); clearRound(); showScreen("intro"); });
