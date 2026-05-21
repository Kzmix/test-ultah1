import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Check, Eye, Gift, Heart, PartyPopper, Trophy, Volume2, VolumeX } from "lucide-react";
import "./styles.css";

const backgrounds = [
  { id: "tent", label: "Cozy Tent", className: "theme-pastel", preview: ["#cbd5e1", "#0f766e"], image: "/party-tent.jpg" },
  { id: "gold", label: "Gold Room", className: "theme-sunny", preview: ["#facc15", "#f8fafc"], image: "/party-gold.jpg" },
  { id: "balloons", label: "Balloon Wall", className: "theme-garden", preview: ["#60a5fa", "#f97316"], image: "/party-balloons.jpg" },
  { id: "cake-table", label: "Cake Table", className: "theme-midnight", preview: ["#111827", "#f59e0b"], image: "/party-cake.jpg" },
];

const kites = [
  { id: "classic", label: "Classic", colors: ["#1982c4", "#8ac926", "#ffca3a"] },
  { id: "candy", label: "Candy", colors: ["#fb7185", "#f9a8d4", "#a78bfa"] },
  { id: "ocean", label: "Ocean", colors: ["#06b6d4", "#38bdf8", "#2dd4bf"] },
  { id: "warm", label: "Warm", colors: ["#f97316", "#facc15", "#ef4444"] },
];

const balloonPalettes = [
  { id: "sunset", label: "Sunset", colors: ["#ff758f", "#ffd166", "#ff9f1c", "#f15bb5"] },
  { id: "mint", label: "Mint", colors: ["#72efdd", "#80ed99", "#b7e4c7", "#48cae4"] },
  { id: "berry", label: "Berry", colors: ["#b5179e", "#7209b7", "#4cc9f0", "#f72585"] },
  { id: "confetti", label: "Confetti", colors: ["#ef4444", "#3b82f6", "#eab308", "#22c55e"] },
];

const cakes = [
  { id: "classic", label: "Strawberry", frosting: "#fff1f2", base: "#fca5a5", accent: "#fb7185" },
  { id: "choco", label: "Cokelat", frosting: "#fef3c7", base: "#7c2d12", accent: "#f59e0b" },
  { id: "matcha", label: "Matcha", frosting: "#ecfccb", base: "#65a30d", accent: "#bef264" },
  { id: "blueberry", label: "Blueberry", frosting: "#dbeafe", base: "#6366f1", accent: "#93c5fd" },
];

const birthdayLetter = [
  "Selamat ulang tahun, Raffa.",
  "Gua tau ini cuma halaman kecil yang dibuat dengan segala drama lampu, dekorasi, dan presentasi dadakan. Tapi serius, gua pengen hari ini kerasa sedikit beda buat lu.",
  "Semoga di umur baru ini, hal-hal yang lagi lu usahain pelan-pelan nemu jalannya. Semoga lu dikasih banyak alasan buat ngerasa lega, ketawa tanpa mikir panjang, dan percaya kalau hidup masih nyimpen banyak hal baik buat lu.",
  "Makasih udah jadi Raffa yang sering fekslot, ngeselin, suka cerita gk jelas, susah gamon, nge ninja, tapi tetep punya cara sendiri buat bikin orang sekitar ngerasa nyaman. Jangan buru-buru jadi versi sempurna dari diri lu. Jadi versi yang lebih tenang, lebih kuat, dan lebih bahagia juga udah keren banget.",
  "Hari ini lu boleh ngerasa spesial. Soalnya emang iya.",
];

const may22Slides = [
  {
    id: "biodiversity",
    image: "/Nagi.png",
    eyebrow: "slide 01",
    label: "22 mei special file",
    title: "22 Mei tuh bukan tanggal random, Raf. dunia literally ngerayain hidup.",
    media: "/biologi.webp",
    mediaAlt: "International Day for Biological Diversity",
    bullets: [
      "PBB menetapkan 22 Mei sebagai International Day for Biological Diversity.",
      "Intinya, tanggal ini dipakai buat ngingetin dunia kalau hidup itu beragam, unik, dan semuanya punya peran.",
      "Jadi kalau dikaitin ke lu: ya cocok aja. Raffa juga versi unik yang kadang ngeselin, tapi tetep penting di circle-nya.",
    ],
    punchline: "intinya, Raf, beda dikit itu bukan bug. kadang itu malah fitur utama.",
  },
  {
    id: "wright",
    image: "/nagi-flower.png",
    eyebrow: "slide 02",
    label: "flying machine",
    title: "di 22 Mei, Wright Brothers dapet paten pesawat terbang.",
    media: "/wright-slide.jpg",
    mediaAlt: "Wright Brothers Flying Machine patent drawing",
    bullets: [
      "Pada 22 Mei 1906, Wright Brothers mendapat paten untuk Flying Machine.",
      "Dari ide yang keliatan mustahil, akhirnya manusia bisa ngebuktiin kalau terbang itu mungkin.",
      "Moral buat ulang tahun lu: hal yang sekarang keliatan jauh, bisa aja suatu hari jadi sesuatu yang lu capai beneran.",
    ],
    punchline: "kalau ada target yang keliatan jauh, santai. mulai aja dulu, nanti juga kebaca jalannya.",
  },
  {
    id: "nasa-apod",
    image: "/nagi-love-sign.png",
    eyebrow: "slide 03",
    label: "nasa apod",
    title: "NASA juga punya foto langit buat tanggal 22 Mei. dan ini cakep banget.",
    media: "/nasas.jpg",
    mediaAlt: "NASA Astronomy Picture of the Day, Pipe Nebula",
    bullets: [
      "APOD NASA tanggal 22 Mei 2009 nampilin Pipe Nebula, awan debu gelap di arah pusat Galaksi Bima Sakti.",
      "Di balik awan gelap itu, ada gas dan debu yang lagi runtuh pelan-pelan buat ngebentuk bintang baru.",
      "Jadi kalau dikaitin ke ulang tahun lu: kadang hal yang keliatan gelap atau diem-diem aja, ternyata lagi nyiapin sesuatu yang bersinar.",
    ],
    punchline: "yang gelap-gelap belum tentu buruk, Raf. bisa aja lagi nyiapin bintang baru. agak keren kan?",
  },
  {
    id: "sherlock",
    image: "/Nagi.png",
    eyebrow: "slide 04",
    label: "sherlock energy",
    title: "22 Mei juga hari lahir Arthur Conan Doyle, kreator Sherlock Holmes.",
    media: "/sherlock.jpg",
    mediaAlt: "Arthur Conan Doyle portrait",
    bullets: [
      "Arthur Conan Doyle lahir pada 22 Mei 1859.",
      "Dia yang bikin Sherlock Holmes, karakter detektif yang hidup dari observasi, logika, dan feeling yang tajem.",
      "Jadi kalau suatu hari lu sok tau tapi ternyata bener, mungkin itu bukan sok tau. mungkin itu efek tanggal lahir.",
    ],
    punchline: "semoga feeling lu makin tajem: mana yang perlu dikejar, mana yang mending ditinggal tidur.",
  },
  {
    id: "maritime",
    image: "/nagi-love-sign.png",
    eyebrow: "slide 05",
    label: "maritime day",
    title: "22 Mei juga National Maritime Day di Amerika.",
    media: "/maritime.png",
    mediaAlt: "National Maritime Day illustration",
    bullets: [
      "Tanggal ini dipakai buat mengenang pelayaran steamship Savannah yang jadi bagian penting sejarah maritim.",
      "Singkatnya: ada vibe perjalanan jauh, berani berangkat, dan percaya tujuan bisa dicapai.",
      "Cocok buat umur baru lu: semoga arahnya makin jelas, walau jalannya kadang muter dulu.",
    ],
    punchline: "kalau tahun ini ombaknya agak ribet, gapapa. pelan-pelan aja, yang penting kapalnya jalan.",
  },
  {
    id: "closing",
    image: "/nagi-flower.png",
    eyebrow: "slide 06",
    label: "bonus slide",
    title: "jadi kesimpulan presentasi dadakan ini...",
    media: "/party-balloons.jpg",
    mediaAlt: "Birthday party balloons",
    bullets: [
      "22 Mei punya hidup yang beragam, ide yang bisa terbang, langit NASA, Sherlock energy, dan perjalanan jauh.",
      "Kalau semua itu digabung, tanggal lahir lu lumayan epic juga ternyata.",
      "Jadi hari ini bukan cuma nambah umur. Anggap aja checkpoint baru.",
    ],
    punchline: "udah, segitu dulu presentasinya. happy birthday, Raffa. tahun ini harus lebih enak dikit, minimal.",
  },
];

const steps = [
  {
    id: "background",
    title: "Pilih background",
    hint: "Pilih vibes ruangan dulu.",
    options: backgrounds,
    confirm: "Pakai background ini",
  },
  {
    id: "kite",
    title: "Pilih layang-layang",
    hint: "Biar atasnya gak sepi.",
    options: kites,
    confirm: "Pasang layang-layang",
  },
  {
    id: "balloon",
    title: "Pilih balon",
    hint: "Yang ini wajib agak rame.",
    options: balloonPalettes,
    confirm: "Iya, balon ini",
  },
  {
    id: "cake",
    title: "Pilih kue",
    hint: "Final touch sebelum surprise.",
    options: cakes,
    confirm: "Kue ini aja",
  },
];

function useTypewriter(text, speed = 38, enabled = true) {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!enabled) {
      setValue("");
      return;
    }
    setValue("");
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setValue(text.slice(0, index));
      if (index >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, enabled]);

  return value;
}

function playTone(type) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.connect(ctx.destination);

    if (type === "blow") {
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.44, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const source = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = 620;
      source.connect(filter);
      filter.connect(gain);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.44);
      source.start();
      source.stop(ctx.currentTime + 0.45);
      return;
    }

    const osc = ctx.createOscillator();
    osc.connect(gain);
    osc.type = type === "flicker" ? "sawtooth" : "triangle";
    osc.frequency.setValueAtTime(type === "flicker" ? 92 : 620, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(type === "flicker" ? 220 : 180, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(type === "flicker" ? 0.045 : 0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
  } catch {
    // Keep the visual story alive even if a browser blocks generated audio.
  }
}

function IntroScene({ onLightOn }) {
  const [switching, setSwitching] = useState(false);
  const typed = useTypewriter("Psst... tekan saklar nya dulu...", 52);

  const handleSwitch = () => {
    if (switching) return;
    setSwitching(true);
    window.dispatchEvent(new Event("birthday-start-music"));
    playTone("click");
    setTimeout(() => playTone("flicker"), 190);
    setTimeout(() => playTone("flicker"), 720);
    setTimeout(onLightOn, 1800);
  };

  return (
    <section className={`intro-scene ${switching ? "flickering" : ""}`}>
      <div className="dark-noise" />
      <p className="intro-whisper">{typed}<span className="typing-caret" /></p>
      <button className={`light-switch ${switching ? "is-on" : ""}`} onClick={handleSwitch} aria-label="Turn on the light">
        <span className="switch-plate">
          <span className="switch-screw top" />
          <span className="switch-toggle" />
          <span className="switch-screw bottom" />
        </span>
      </button>
    </section>
  );
}

function MusicControl() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [status, setStatus] = useState("music1.mp3");

  useEffect(() => {
    const start = () => {
      if (!audioRef.current) return;
      audioRef.current.volume = 0.42;
      audioRef.current.play()
        .then(() => setStatus("music1.mp3"))
        .catch(() => setStatus("tap icon"));
    };
    window.addEventListener("birthday-start-music", start);
    return () => window.removeEventListener("birthday-start-music", start);
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  const toggle = () => {
    if (audioRef.current?.paused) audioRef.current.play().catch(() => setStatus("tap icon"));
    setMuted((value) => !value);
  };

  return (
    <div className="music-control" title="Music control">
      <audio ref={audioRef} loop preload="auto">
        <source src="/music1.mp3" type="audio/mpeg" />
        <source src="/music1.mp3.mp3" type="audio/mpeg" />
      </audio>
      <button onClick={toggle} aria-label={muted ? "Unmute music" : "Mute music"}>
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <span>{muted ? "sunyi" : status}</span>
    </div>
  );
}

function ChatBubble({ children, onClick, pulse = false }) {
  const text = useTypewriter(children, 24);
  return (
    <button className={`chat-bubble ${pulse ? "pulse" : ""}`} onClick={onClick}>
      {text}<span className="typing-caret" />
    </button>
  );
}

function TypedText({ text }) {
  const typed = useTypewriter(text, 24);
  return <>{typed}<span className="typing-caret" /></>;
}

function DecorationScene({ onReveal }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [choices, setChoices] = useState({});
  const [draft, setDraft] = useState({});
  const [chat, setChat] = useState("masih sepi banget ya. yuk kita siapin yang bagus buat Raffa.");
  const [postCakeChat, setPostCakeChat] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [letterDone, setLetterDone] = useState(false);
  const [reaction, setReaction] = useState(0);

  const readyForLetter = stepIndex >= steps.length;
  const step = readyForLetter ? null : steps[stepIndex];
  const selected = step ? draft[step.id] || choices[step.id] || step.options[0] : null;

  const choose = (option) => {
    setDraft((current) => ({ ...current, [step.id]: option }));
    setReaction((value) => value + 1);
  };

  const confirm = () => {
    const value = draft[step.id] || selected;
    const nextChoices = { ...choices, [step.id]: value };
    setChoices(nextChoices);
    setReaction((count) => count + 1);

    if (step.id === "background") {
      setChat("oke, background-nya dapet. hasil akhirnya nanti baru gue kasih lihat.");
    } else if (step.id === "cake") {
      setChat("nah, ini baru keliatan niat.");
      setPostCakeChat(1);
    } else {
      setChat("sip, yang ini masuk. lanjut dikit lagi.");
    }

    setTimeout(() => {
      if (step.id === "cake") {
        setStepIndex(steps.length);
      } else {
        setStepIndex((valueIndex) => valueIndex + 1);
      }
    }, 520);
  };

  const advancePostCake = () => {
    if (postCakeChat === 1) {
      setChat("penasaran kan hasil akhirnya bakal kayak gimana?");
      setPostCakeChat(2);
    } else if (postCakeChat === 2) {
      setChat("tapi bentar, gue ada sesuatu dulu buat lo. dibaca ya.");
      setPostCakeChat(3);
    } else if (postCakeChat === 3) {
      setPostCakeChat(4);
    }
  };

  return (
    <section className="empty-scene">
      <div className="empty-glow" />
      <CharacterComponent type="dog" reactKey={reaction} ghost />
      <CharacterComponent type="bunny" reactKey={reaction} ghost />

      {!readyForLetter && (
        <>
          <ChatBubble>{chat}</ChatBubble>
          <div className="choice-board">
            <div className="choice-heading">
              <span>{step.title}</span>
              <p>{step.hint}</p>
            </div>
            <div className="choice-grid">
              {step.options.map((option) => (
                <OptionCard
                  key={option.id}
                  kind={step.id}
                  option={option}
                  selected={selected.id === option.id}
                  onClick={() => choose(option)}
                />
              ))}
            </div>
            <button className="confirm-choice" onClick={confirm}>
              <Check size={18} /> {step.confirm}
            </button>
          </div>
        </>
      )}

      {readyForLetter && !letterOpen && postCakeChat < 4 && (
        <div className="tap-layer" onClick={advancePostCake} role="button" tabIndex={0} aria-label="Next chat">
          <div className="chat-bubble pulse">
            <TypedText text={chat} />
          </div>
          {postCakeChat === 3 && (
            <span className="tap-hint">tap layar sekali lagi</span>
          )}
        </div>
      )}

      {readyForLetter && postCakeChat >= 4 && (
        <Envelope opened={letterOpen} letterDone={letterDone} onOpen={() => setLetterOpen(true)} onDone={() => setLetterDone(true)} onReveal={() => onReveal(choices)} />
      )}

      {!readyForLetter && <ChoiceShelf choices={choices} />}
    </section>
  );
}

function OptionCard({ kind, option, selected, onClick }) {
  return (
    <button className={`option-card ${selected ? "selected" : ""}`} onClick={onClick}>
      <ChoicePreview kind={kind} option={option} />
      <strong>{option.label}</strong>
    </button>
  );
}

function ChoicePreview({ kind, option }) {
  if (!option) return <span className="choice-empty-preview" />;
  if (kind === "background") return <span className={`mini-bg ${option.image ? "image-preview" : ""}`} style={{ "--a": option.preview[0], "--b": option.preview[1], "--preview-bg": option.image ? `url(${option.image})` : undefined }} />;
  if (kind === "kite") return <MiniKites kite={option} />;
  if (kind === "balloon") return <span className="mini-balloons">{option.colors.map((color) => <i key={color} style={{ background: color }} />)}</span>;
  if (kind === "cake") return <MiniCake cake={option} />;
  return null;
}

function ChoiceShelf({ choices }) {
  const rows = [
    ["background", "Background"],
    ["kite", "Layang-layang"],
    ["balloon", "Balon"],
    ["cake", "Kue"],
  ];

  return (
    <aside className="choice-shelf">
      <div className="shelf-title"><Gift size={17} /> your choice</div>
      {rows.map(([key, label]) => (
        <div className="shelf-row" key={key}>
          <ChoicePreview kind={key} option={choices[key]} />
          <div>
            <span>{label}</span>
            <strong>{choices[key]?.label || "-"}</strong>
          </div>
        </div>
      ))}
    </aside>
  );
}

function Envelope({ opened, letterDone, onOpen, onDone, onReveal }) {
  return (
    <div className={`letter-area ${opened ? "opened" : ""}`}>
      {!opened && (
        <button className="envelope" onClick={onOpen} aria-label="Open letter">
          <span className="env-back" />
          <span className="env-paper"><Heart size={30} /></span>
          <span className="env-flap" />
          <span className="tear-line" />
        </button>
      )}
      {opened && (
        <div className="letter-card">
          <div className="letter-template">
            <div className="letter-header">
              <span>22 Mei</span>
              <strong>for Raffa</strong>
            </div>
            <div className="letter-body">
              <span className="letter-kicker">surat kecil dulu</span>
              {birthdayLetter.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="letter-signature">
              <span>from</span>
              <strong>Putra Ganteng :)</strong>
            </div>
          </div>
          <button onClick={letterDone ? onReveal : onDone}>
            {letterDone ? "lihat result dekorasi" : "sudah"}
          </button>
        </div>
      )}
    </div>
  );
}

function CountdownScene({ onDone }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((value) => {
        if (value <= 1) {
          clearInterval(timer);
          setTimeout(onDone, 720);
          return 0;
        }
        return value - 1;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <section className="countdown-scene">
      <Garland kite={kites[0]} />
      <div className="countdown-orb">
        <span>{count > 0 ? count : "surprise!"}</span>
      </div>
      <p>siap-siap... dekorasinya mau kebuka.</p>
    </section>
  );
}

function GuideTourScene({ onDone }) {
  const [index, setIndex] = useState(0);
  const card = may22Slides[index];
  const typedTitle = useTypewriter(card.title, 24, true);
  const typedPunchline = useTypewriter(card.punchline, 18, typedTitle.length >= card.title.length);

  const next = () => {
    if (index >= may22Slides.length - 1) {
      onDone();
      return;
    }
    setIndex((value) => value + 1);
  };

  return (
    <section className="guide-scene slides-mode">
      <div className="guide-room" />
      <div className="guide-cast guide-cast-left">
        <img className="guide-character" src={card.image} alt="Nagi guide" />
      </div>
      <div className="guide-dialog slideshow-dialog">
        <span className="guide-name">Nagi</span>
        <div className="mobile-cast-strip">
          <img src={card.image} alt="Nagi guide" />
          <CharacterComponent type="dog" reactKey={index + 1} />
          <CharacterComponent type="bunny" reactKey={index + 1} />
        </div>
        <div className="slideshow-window">
          <div className="slide-toolbar">
            <span className="slide-appname">fun facts for raffa.pptx</span>
            <span className="slide-count">{String(index + 1).padStart(2, "0")} / {String(may22Slides.length).padStart(2, "0")}</span>
          </div>
          <div className="slide-frame">
            <div className="slide-sidebar">
              {may22Slides.map((item, miniIndex) => (
                <button
                  key={item.id}
                  className={`slide-mini ${miniIndex === index ? "active" : ""}`}
                  onClick={() => setIndex(miniIndex)}
                >
                  <span>{String(miniIndex + 1).padStart(2, "0")}</span>
                  <strong>{item.label}</strong>
                </button>
              ))}
            </div>
            <div className="slide-canvas">
              <div className="mading-topline">
                <span className="eyebrow">{card.eyebrow}</span>
                <span className="slide-tag">{card.label}</span>
              </div>
              <h2>{typedTitle}<span className="typing-caret" /></h2>
              {card.media && (
                <figure className="slide-media">
                  <img src={card.media} alt={card.mediaAlt} />
                </figure>
              )}
              <div className="slide-bullets">
                {card.bullets.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
              <div className="slide-note">
                <span>catatan nagi</span>
                <strong>{typedPunchline}<span className="typing-caret" /></strong>
              </div>
            </div>
          </div>
        </div>
        <div className="guide-footer">
          <div className="guide-dots" aria-label="Guide progress">
            {may22Slides.map((item, dotIndex) => <span key={item.id} className={dotIndex === index ? "active" : ""} />)}
          </div>
          <div className="slide-actions">
            <button className="guide-ghost" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0}>
              balik
            </button>
            <button className="guide-next" onClick={next}>
              {index === may22Slides.length - 1 ? "lanjut ke reveal" : "slide berikutnya"}
            </button>
          </div>
        </div>
      </div>
      <div className="guide-cast guide-cast-right">
        <CharacterComponent type="dog" reactKey={index + 1} />
        <CharacterComponent type="bunny" reactKey={index + 1} />
      </div>
    </section>
  );
}

function FinalScene({ choices }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confetti, setConfetti] = useState(false);
  const [dim, setDim] = useState(false);
  const [endingUnlocked, setEndingUnlocked] = useState(false);
  const [lastMessageOpen, setLastMessageOpen] = useState(false);
  const title = useTypewriter("Selamat ulang tahun, Raffa!", 52);
  const message = useTypewriter(
    "Ini dia hasil dekorasi pilihan lu. Semoga harinya kerasa hangat, rame secukupnya, dan penuh alasan kecil buat senyum. Makasih udah jadi Raffa yang seru, random, dan tetap punya hati baik. Semoga tahun ini banyak hal baik yang datang pelan-pelan tapi pasti.",
    23,
    title.length >= "Selamat ulang tahun, Raffa!".length,
  );
  const closingMessage = useTypewriter(
    "Lu gak harus selalu kuat buat tetep berarti. Pelan-pelan aja, tapi jangan berhenti percaya kalau hal baik masih bisa datang ke hidup lu.",
    22,
    lastMessageOpen,
  );
  const pieces = useMemo(() => Array.from({ length: 90 }, (_, index) => ({
    id: index,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 1.8}s`,
    duration: `${2.8 + Math.random() * 2.2}s`,
    color: ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#f72585"][index % 6],
  })), []);

  const blow = () => {
    if (!candlesLit) return;
    playTone("blow");
    setCandlesLit(false);
    setDim(true);
    setTimeout(() => setDim(false), 650);
    setTimeout(() => setConfetti(true), 520);
    setTimeout(() => setEndingUnlocked(true), 1150);
  };

  return (
    <section
      className={`result-scene ${choices.background?.className || "theme-pastel"} ${choices.background?.image ? "party-image-bg" : ""} ${dim ? "wish-dim" : ""} ${endingUnlocked ? "ending-mode" : ""}`}
      style={choices.background?.image ? { "--party-bg": `url(${choices.background.image})` } : undefined}
    >
      {endingUnlocked && <div className="starfield" aria-hidden="true">{Array.from({ length: 26 }).map((_, index) => <span key={index} />)}</div>}
      {confetti && <div className="confetti-layer">{pieces.map((piece) => <span key={piece.id} style={{ left: piece.left, animationDelay: piece.delay, animationDuration: piece.duration, background: piece.color }} />)}</div>}
      <Garland kite={choices.kite || kites[0]} />
      <div className="result-layout">
        <div className="result-copy">
          <span className="eyebrow"><Eye size={16} /> surprise reveal</span>
          <h1>{title}<span className="typing-caret" /></h1>
          <p>{message}</p>
        </div>
        <div className="result-stage">
          <BalloonCluster palette={choices.balloon || balloonPalettes[0]} active />
          <CakeDisplay cake={choices.cake || cakes[0]} active candlesLit={candlesLit} />
          <CharacterComponent type="dog" reactKey={confetti ? 1 : 0} />
          <CharacterComponent type="bunny" reactKey={confetti ? 1 : 0} />
          <button className="blow-button" onClick={blow}>
            <PartyPopper size={19} /> {candlesLit ? "Tiup Lilin" : "Harapannya dikirim"}
          </button>
        </div>
      </div>
      {endingUnlocked && (
        <div className="ending-panel">
          <div className="achievement-card">
            <span><Trophy size={16} /> achievement unlocked</span>
            <strong>Raffa survived another year</strong>
            <p>wish-nya udah dikirim. sekarang tinggal jalanin tahun baru ini pelan-pelan.</p>
          </div>
          <button className={`last-message-card ${lastMessageOpen ? "open" : ""}`} onClick={() => setLastMessageOpen(true)}>
            <span>{lastMessageOpen ? "pesan terakhir" : "buka pesan terakhir"}</span>
            <strong>{lastMessageOpen ? closingMessage : "tap sekali lagi"}</strong>
          </button>
        </div>
      )}
    </section>
  );
}

function Garland({ kite }) {
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 14 }).map((_, index) => (
        <span key={index} style={{ background: kite.colors[index % kite.colors.length] }} />
      ))}
    </div>
  );
}

function MiniKites({ kite }) {
  return <span className="mini-kites">{kite.colors.map((color) => <i key={color} style={{ background: color }} />)}</span>;
}

function MiniCake({ cake }) {
  return <span className="mini-cake" style={{ "--cake-base": cake.base, "--cake-frost": cake.frosting, "--cake-accent": cake.accent }} />;
}

function BalloonCluster({ palette, active }) {
  return (
    <div className={`balloon-cluster ${active ? "pop-in" : ""}`}>
      {palette.colors.map((color, index) => (
        <span key={`${palette.id}-${color}`} className={`balloon b${index + 1}`} style={{ "--balloon": color }}>
          <i />
        </span>
      ))}
    </div>
  );
}

function CakeDisplay({ cake, active, candlesLit }) {
  return (
    <div className={`cake-wrap ${active ? "cake-arrive" : ""}`}>
      <div className="candles">
        {[0, 1, 2].map((item) => (
          <span key={item} className="candle">
            <i className={candlesLit ? "flame lit" : "flame"} />
          </span>
        ))}
      </div>
      <div className="cake" style={{ "--cake-base": cake.base, "--cake-frost": cake.frosting, "--cake-accent": cake.accent }}>
        <span className="cake-top" />
        <span className="cake-body" />
        <span className="cake-plate" />
      </div>
    </div>
  );
}

function CharacterComponent({ type, reactKey, ghost = false }) {
  const [reacting, setReacting] = useState(false);

  useEffect(() => {
    if (!reactKey) return;
    setReacting(true);
    const timer = setTimeout(() => setReacting(false), 620);
    return () => clearTimeout(timer);
  }, [reactKey]);

  if (type === "dog") {
    return (
      <div className={`character dog ${ghost ? "ghost" : ""} ${reacting ? "react" : ""}`}>
        <span className="ear" />
        <span className="head"><i className="eye" /><i className="nose" /></span>
        <span className="body" />
        <span className="tail" />
      </div>
    );
  }

  return (
    <div className={`character bunny ${ghost ? "ghost" : ""} ${reacting ? "react" : ""}`}>
      <span className="ear left" />
      <span className="ear right" />
      <span className="head"><i className="eye left" /><i className="eye right" /><i className="blush" /></span>
      <span className="body" />
    </div>
  );
}

function App() {
  const [scene, setScene] = useState("intro");
  const [choices, setChoices] = useState({});

  return (
    <>
      {scene === "intro" && <IntroScene onLightOn={() => setScene("decorate")} />}
      {scene === "decorate" && <DecorationScene onReveal={(value) => { setChoices(value); setScene("guide"); }} />}
      {scene === "guide" && <GuideTourScene onDone={() => setScene("countdown")} />}
      {scene === "countdown" && <CountdownScene onDone={() => setScene("final")} />}
      {scene === "final" && <FinalScene choices={choices} />}
      <MusicControl />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

