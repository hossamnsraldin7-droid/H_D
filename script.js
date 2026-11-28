const CONFIG = {
  letterPassword: "DODO",
  lyricsPassword: "HOSO",

  message: `The memorable dates forever.

22/10/2026 → HOSO said , I love you (to Dodo)
29/10/2026 → HOSO said, I'm jealous over you 
(to Dodo)
19/11/2026 → DODO said, (me too) when Hoso said 
(I love you)
24/11/2026 → DODO said, I love you (to Hoso)
`,
  signature: " LOVE U , DODO ",

  lyricsHeading: " Bahebak ",

  lyrics: [
    { text: " مهما ببعد , قلبي انا وياك حبيبي عليك يطمني ", delay: 2000 },
    { text: " من اللي فيا عينيا بقت شايفاك وحاسس بيك بتلمسني ", delay: 3000 },
    { text: " وهعمل ايه؟ بتوحشني , حبيبي خلاص حياتي معاك ", delay: 3000 },
    { text: " وهانت بكرة انا راجع وآه دلوقتي لو سامع ", delay: 3000 },
    { text: " بحبك نفسي اقولهالك وانا ايدي في ايديك ", delay: 3000 },
    { text: " حبيبي بقولك اتطمن , كلامك ليا بيهون " , delay : 3000},
    { text: " سنين عدت هعيدهالك وانا قدام عينيك " , delay : 4000},
    { text: " ياللي عشت في حضنك احلى سنين نسيت انا مين ولا بنساك " , delay : 3000},
    { text: " كل كلمة حب ما بين اتنين , هتوصف ايه في لحظة معاك؟ " , delay : 3000},
    { text: " وهعمل ايه؟ بتوحشني , حبيبي خلاص حياتي معاك " , delay : 3000},
    { text: " وهانت بكرة انا راجع وآه دلوقتي لو سامع " , delay : 3000},
    { text: " بحبك نفسي اقولهالك وانا ايدي في ايديك " , delay : 3000},
    { text: " حبيبي بقولك اتطمن , كلامك ليا بيهون " , delay : 3000},
    { text: " سنين عدت هعيدهالك وانا قدام عينيك " , delay : 1000},
  ],
  firstLineDelay: 1000
};

const $ = (id) => document.getElementById(id);
const heartButton = $("heartButton");
const letterLayer = $("letterLayer");
const backdrop = $("backdrop");
const envelopeCard = $("envelopeCard");
const secretForm = $("secretForm");
const secretInput = $("secretInput");
const errorMessage = $("errorMessage");
const messageContent = $("messageContent");
const personalMessage = $("personalMessage");
const messageSignature = $("messageSignature");
const nextButton = $("nextButton");
const lyricsLayer = $("lyricsLayer");
const lyricsList = $("lyricsList");
const lyricsEnd = $("lyricsEnd");
const lyricsProgress = $("lyricsProgress");
const replayButton = $("replayButton");

const typingDots = document.querySelector(".typing");

let stage = "letter-password";
let timers = [];
let linesShown = 0;
let typingTimer = null;

function focusPassword() {
  window.setTimeout(() => secretInput.focus(), 280);
}

function openLetter() {
  letterLayer.classList.add("open");
  letterLayer.setAttribute("aria-hidden", "false");
  focusPassword();
}

function closeLetter() {
  letterLayer.classList.remove("open");
  letterLayer.setAttribute("aria-hidden", "true");
  secretInput.value = "";
  errorMessage.textContent = "";
}

function wrongPassword() {
  errorMessage.textContent = "Incorrect , Try the secret word again.";
  envelopeCard.classList.remove("shake");
  void envelopeCard.offsetWidth;
  envelopeCard.classList.add("shake");
  secretInput.select();
}

heartButton.addEventListener("click", () => {
  if (stage === "letter-password" || stage === "lyrics-password") openLetter();
});
backdrop.addEventListener("click", closeLetter);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && letterLayer.classList.contains("open")) closeLetter();
});

secretForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = secretInput.value;

  if (stage === "letter-password") {
    if (value === CONFIG.letterPassword) revealMessage();
    else wrongPassword();
    return;
  }

  if (stage === "lyrics-password") {
    if (value === CONFIG.lyricsPassword) revealLyrics();
    else wrongPassword();
  }
});

function revealMessage() {
  stage = "letter-message";
  secretForm.hidden = true;
  errorMessage.textContent = "";
  $("cardDescription").hidden = true;
  $("cardIcon").textContent = "♡";
  $("cardOverline").textContent = " ";
  $("cardTitle").textContent = "The memorable dates of our love";
  $("stepLabel").textContent = " FOR DODO ";
  $("stepCount").innerHTML = '1 <i>/</i> 2';

  envelopeCard.classList.add("flap-open");
  window.setTimeout(() => {
    messageContent.hidden = false;
    personalMessage.textContent = "";
    personalMessage.classList.add("is-typing");
    messageSignature.textContent = CONFIG.signature;
    messageSignature.classList.remove("visible");
    typeLetter(CONFIG.message);
  }, 520);
}

function typeLetter(text) {
  if (typingTimer) clearInterval(typingTimer);
  const characters = Array.from(String(text));
  let index = 0;
  const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 24;

  if (speed === 0) {
    personalMessage.textContent = text;
    personalMessage.classList.remove("is-typing");
    messageSignature.classList.add("visible");
    return;
  }

  typingTimer = setInterval(() => {
    if (index >= characters.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      personalMessage.classList.remove("is-typing");
      messageSignature.classList.add("visible");
      return;
    }
    personalMessage.textContent += characters[index];
    index += 1;
  }, speed);
}

nextButton.addEventListener("click", () => {
  stage = "lyrics-password";
  envelopeCard.classList.add("transition-out");

  window.setTimeout(() => {
    messageContent.hidden = true;
    secretForm.hidden = false;
    $("cardDescription").hidden = false;
    $("cardDescription").textContent = "Do you remember the song we were going to sing together ?";
    $("cardIcon").textContent = "✧";
    $("cardOverline").textContent = " ♡ ";
    $("cardTitle").textContent = " Donyaty ";
    $("submitText").textContent = "Reveal the song";
    $("stepLabel").textContent = "THE NEXT LITTLE SURPRISE";
    $("stepCount").innerHTML = '2 <i>/</i> 2';
    errorMessage.textContent = "";
    secretInput.value = "";
    envelopeCard.classList.remove("transition-out");
    focusPassword();
  }, 430);
});

function revealLyrics() {
  closeLetter();
  $("lyricsHeading").textContent = CONFIG.lyricsHeading;
  $("lyricsSubheading").textContent = CONFIG.lyricsSubheading;
  lyricsLayer.classList.add("open");
  lyricsLayer.setAttribute("aria-hidden", "false");
  stage = "lyrics";
  playLyrics();
}

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function playLyrics() {
  clearTimers();
  lyricsList.replaceChildren();
  lyricsEnd.hidden = true;
  replayButton.hidden = true;
  linesShown = 0;

  typingDots.classList.remove("hidden");

  if (!CONFIG.lyrics.length) {
    lyricsProgress.textContent = "Add your lines in script.js";
    replayButton.hidden = false;

     typingDots.classList.add("hidden");

    return;
  }

  lyricsProgress.textContent = "A line at a time";
  let elapsed = Math.max(0, Number(CONFIG.firstLineDelay) || 0);

  CONFIG.lyrics.forEach((lyric, index) => {
    const timer = setTimeout(() => {
      lyricsList.querySelectorAll(".lyric-line.current").forEach((item) => {
        item.classList.remove("current");
        item.classList.add("past");
      });
      const line = document.createElement("p");
      line.className = "lyric-line current";
      line.textContent = lyric.text;
      lyricsList.appendChild(line);
      linesShown += 1;
      lyricsProgress.textContent =
        `${String(linesShown).padStart(2, "0")} / ${String(CONFIG.lyrics.length).padStart(2, "0")}`;
      line.scrollIntoView({ behavior: "smooth", block: "center" });
    }, elapsed);

    timers.push(timer);
    elapsed += Math.max(0, Number(lyric.delay) || 0);
  });

  timers.push(setTimeout(() => {
    lyricsEnd.hidden = false;
    replayButton.hidden = false;

     typingDots.classList.add("hidden");

  }, elapsed + 650));
}

replayButton.addEventListener("click", playLyrics);

personalMessage.textContent = CONFIG.message;
messageSignature.textContent = CONFIG.signature;
$("lyricsHeading").textContent = CONFIG.lyricsHeading;
$("lyricsSubheading").textContent = CONFIG.lyricsSubheading;
document.getElementById("replayButton").addEventListener("click", () => {window.location.reload();});
