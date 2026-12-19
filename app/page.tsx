"use client";

import { useEffect, useState } from "react";

type Section = "Dashboard" | "Grammar" | "Vocabulary" | "Reading" | "Practice Tests" | "Mock Exams" | "Progress";

const navItems: { label: Section; icon: string }[] = [
  { label: "Dashboard", icon: "▦" },
  { label: "Grammar", icon: "Aa" },
  { label: "Vocabulary", icon: "◫" },
  { label: "Reading", icon: "≡" },
  { label: "Practice Tests", icon: "✓" },
  { label: "Mock Exams", icon: "▣" },
  { label: "Progress", icon: "⌁" },
];

const weekly = [68, 82, 55, 92, 74, 48, 35];
const weekdays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

const words = [
  { word: "acquire", type: "verb", tr: "edinmek, kazanmak", sentence: "Scientists acquire knowledge through systematic research.", trSentence: "Bilim insanları sistematik araştırma yoluyla bilgi edinir." },
  { word: "substantial", type: "adjective", tr: "önemli, sağlam", sentence: "The study produced substantial evidence for the theory.", trSentence: "Çalışma teori için önemli kanıtlar sundu." },
  { word: "preliminary", type: "adjective", tr: "ön, başlangıç niteliğinde", sentence: "Preliminary findings indicate a positive trend.", trSentence: "Ön bulgular olumlu bir eğilime işaret ediyor." },
];

const questions = [
  {
    text: "The rapid development of technology has ______ the way we communicate.",
    options: ["reformed", "transformed", "resolved", "recovered", "replaced"],
    answer: 1,
    explanation: "\"Transform\" burada iletişim biçiminde köklü bir değişiklik anlamında en uygun seçenektir.",
  },
];

export default function Home() {
  const [active, setActive] = useState<Section>("Dashboard");
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [tasks, setTasks] = useState([true, true, false, false]);
  const [examOpen, setExamOpen] = useState(false);
  const [seconds, setSeconds] = useState(10800);

  useEffect(() => {
    const saved = localStorage.getItem("yds-theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("yds-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    if (!examOpen || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [examOpen, seconds]);

  const completedTasks = tasks.filter(Boolean).length;
  const progress = Math.round((completedTasks / tasks.length) * 100);
  const formattedTime = `${String(Math.floor(seconds / 3600)).padStart(2, "0")}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  function navigate(section: Section) {
    setActive(section);
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <button className="brand" onClick={() => navigate("Dashboard")} aria-label="YDS Master ana sayfa">
          <span className="brand-mark">Y</span>
          <span>YDS <strong>MASTER</strong></span>
        </button>
        <nav aria-label="Ana menü">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${active === item.label ? "active" : ""}`}
              onClick={() => navigate(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <div className="avatar">AE</div>
          <div><b>Ayşe Erdem</b><span>B2 Seviye</span></div>
          <button aria-label="Profil seçenekleri">•••</button>
        </div>
      </aside>
      {menuOpen && <button className="menu-backdrop" aria-label="Menüyü kapat" onClick={() => setMenuOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Menüyü aç">☰</button>
          <div className="search"><span>⌕</span><input aria-label="Kelime veya konu ara" placeholder="Kelime veya konu ara..." /></div>
          <div className="top-actions">
            <button className="icon-button" onClick={() => setDark((value) => !value)} aria-label="Temayı değiştir">{dark ? "☀" : "☾"}</button>
            <button className="icon-button notification" aria-label="Bildirimler">♢<span /></button>
          </div>
        </header>

        <div className="content">
          {active === "Dashboard" && (
            <>
              <div className="page-heading">
                <div><p className="eyebrow">19 ARALIK 2026</p><h1>Günaydın, Ayşe <span>👋</span></h1></div>
                <button className="primary-button" onClick={() => navigate("Practice Tests")}>Çalışmaya Devam Et <span>→</span></button>
              </div>

              <section className="stats-grid" aria-label="Genel istatistikler">
                <article className="stat-card"><div className="stat-icon teal">◷</div><div><span>Çalışma Süresi</span><strong>1 sa 42 dk</strong><small>Bu hafta +18%</small></div></article>
                <article className="stat-card"><div className="stat-icon blue">✓</div><div><span>Çözülen Soru</span><strong>48</strong><small>Hedef: 60 soru</small></div></article>
                <article className="stat-card"><div className="stat-icon purple">A</div><div><span>Öğrenilen Kelime</span><strong>126</strong><small>Son 7 gün</small></div></article>
                <article className="stat-card"><div className="stat-icon orange">◎</div><div><span>Hedef YDS Puanı</span><strong>85</strong><small>Tahmini: 78</small></div></article>
              </section>

              <section className="dashboard-grid">
                <article className="panel weekly-panel">
                  <div className="panel-heading"><div><h2>Haftalık Çalışma</h2><p>Son 7 günün performansı</p></div><button>Bu Hafta⌄</button></div>
                  <div className="chart" aria-label="Haftalık çalışma grafiği">
                    <div className="chart-lines"><span/><span/><span/><span/></div>
                    {weekly.map((value, index) => <div className="bar-wrap" key={weekdays[index]}><div className="bar" style={{height: `${value}%`}}><span>{value}</span></div><small>{weekdays[index]}</small></div>)}
                  </div>
                </article>

                <article className="panel goal-panel">
                  <div className="panel-heading"><div><h2>Bugünkü Hedef</h2><p>Günlük çalışma ilerlemesi</p></div><span className="goal-percent">{progress}%</span></div>
                  <div className="goal-ring" style={{"--progress": `${progress * 3.6}deg`} as React.CSSProperties}><div><strong>{progress}%</strong><span>Tamamlandı</span></div></div>
                  <div className="task-list">
                    {["Grammar - 30 dk", "Vocabulary - 20 kelime", "Reading - 1 metin", "Practice - 15 soru"].map((task, index) => (
                      <button key={task} className={tasks[index] ? "done" : ""} onClick={() => setTasks((old) => old.map((item, i) => i === index ? !item : item))}>
                        <span>{tasks[index] ? "✓" : ""}</span>{task}
                      </button>
                    ))}
                  </div>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel continue-panel">
                  <div className="panel-heading"><div><h2>Kaldığın Yerden Devam Et</h2><p>Son çalışma oturumun</p></div></div>
                  <div className="lesson-row"><div className="lesson-icon">Aa</div><div><span>Grammar</span><h3>Relative Clauses</h3><div className="mini-progress"><i style={{width:"68%"}} /></div></div><div className="lesson-percent">68%</div><button onClick={() => navigate("Grammar")}>Devam Et →</button></div>
                </article>
                <article className="panel word-panel">
                  <div className="word-top"><span>Günün Kelimesi</span><button aria-label="Favorilere ekle">♡</button></div>
                  <h2>{words[wordIndex].word}</h2><em>{words[wordIndex].type}</em><p>{words[wordIndex].tr}</p>
                  <button onClick={() => setWordIndex((wordIndex + 1) % words.length)}>Sonraki Kelime →</button>
                </article>
              </section>
            </>
          )}

          {active === "Vocabulary" && (
            <section>
              <div className="page-heading"><div><p className="eyebrow">KELIME ÇALIŞMASI</p><h1>Kelime Kartları</h1></div><button className="primary-button" onClick={() => setFlipped(false)}>Yeni Çalışma</button></div>
              <div className="flashcard-layout">
                <article className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped((value) => !value)}>
                  <div className="flashcard-front"><span>{words[wordIndex].type}</span><h2>{words[wordIndex].word}</h2><p>{words[wordIndex].sentence}</p><small>Cevabı görmek için karta dokun</small></div>
                  {flipped && <div className="flashcard-back"><h2>{words[wordIndex].tr}</h2><p>{words[wordIndex].trSentence}</p></div>}
                </article>
                <div className="flashcard-actions"><button onClick={() => setWordIndex((wordIndex + 1) % words.length)}>Hatırlamıyorum</button><button className="known" onClick={() => setWordIndex((wordIndex + 1) % words.length)}>Biliyorum</button></div>
              </div>
            </section>
          )}

          {active === "Grammar" && (
            <section>
              <div className="page-heading"><div><p className="eyebrow">DİL BİLGİSİ</p><h1>Grammar Konuları</h1></div></div>
              <div className="topic-grid">
                {["Tenses","Passive Voice","Modals","Causative","Relative Clauses","Noun Clauses","Adverbial Clauses","If Clauses","Wish Clauses","Gerunds & Infinitives","Participles","Conjunctions"].map((topic, index) => (
                  <article className="topic-card" key={topic}><div>{index + 1}</div><h3>{topic}</h3><p>{index < 5 ? "İlerleme: 68%" : "Yeni konu"}</p><span className="topic-progress"><i style={{width: index < 5 ? "68%" : "0%"}} /></span></article>
                ))}
              </div>
            </section>
          )}

          {active === "Reading" && (
            <section>
              <div className="page-heading"><div><p className="eyebrow">OKUMA BECERİSİ</p><h1>Reading Practice</h1></div></div>
              <article className="reading-card"><div className="reading-meta"><span>B2 · Orta Üstü</span><span>~5 dakika</span></div><h2>Renewable Energy and the Future</h2><p>As concerns about climate change intensify, governments and private organizations are investing heavily in renewable energy sources. Unlike fossil fuels, wind and solar power generate electricity with minimal greenhouse gas emissions. However, the transition is not straightforward: storage technologies and infrastructure must also develop rapidly.</p><button className="primary-button">Metni Çöz →</button></article>
            </section>
          )}

          {(active === "Practice Tests" || active === "Mock Exams") && (
            <section>
              <div className="page-heading"><div><p className="eyebrow">{active === "Mock Exams" ? "SINAV MODÜLÜ" : "SORU ÇÖZME"}</p><h1>{active === "Mock Exams" ? "Deneme Sınavları" : "Practice Test"}</h1></div>{active === "Mock Exams" && <button className="primary-button" onClick={() => setExamOpen(true)}>Sınavı Başlat</button>}</div>
              {active === "Practice Tests" ? (
                <article className="question-card">
                  <div className="question-header"><span>VOCABULARY · ZOR</span><b>1 / 20</b></div>
                  <h2>{questions[0].text}</h2>
                  <div className="options">{questions[0].options.map((option, index) => (
                    <button key={option} className={`${selected === index ? "selected" : ""} ${showAnswer && index === questions[0].answer ? "correct" : ""}`} onClick={() => setSelected(index)}><b>{String.fromCharCode(65 + index)}</b><span>{option}</span></button>
                  ))}</div>
                  {showAnswer && <div className="answer-explanation"><strong>Doğru cevap: {questions[0].options[questions[0].answer]}</strong><p>{questions[0].explanation}</p></div>}
                  <button className="primary-button answer-button" disabled={selected === null} onClick={() => setShowAnswer(true)}>Cevabı Kontrol Et</button>
                </article>
              ) : (
                <div className="exam-grid">
                  {["YDS Deneme 01","YDS Deneme 02","YDS Deneme 03"].map((exam, index) => <article className="exam-card" key={exam}><div className={`exam-score ${index === 0 ? "" : "empty"}`}>{index === 0 ? "78" : "—"}</div><h3>{exam}</h3><p>{index === 0 ? "Tamamlandı · 80 soru" : "Henüz çözülmedi"}</p><button onClick={() => setExamOpen(true)}>{index === 0 ? "Tekrar Çöz" : "Başla"} →</button></article>)}
                </div>
              )}
            </section>
          )}

          {active === "Progress" && (
            <section>
              <div className="page-heading"><div><p className="eyebrow">GELİŞİM TAKİBİ</p><h1>Performansın</h1></div></div>
              <div className="progress-grid"><article className="panel"><h2>Doğru Oranı</h2><div className="big-stat">74%</div><p>Son 30 günlük performans</p></article><article className="panel"><h2>Çözülen Soru</h2><div className="big-stat">1.248</div><p>Toplam soru sayısı</p></article><article className="panel"><h2>Tahmini Puan</h2><div className="big-stat">78</div><p>Hedef: 85 puan</p></article></div>
            </section>
          )}
        </div>
      </main>

      {examOpen && (
        <div className="exam-modal" role="dialog" aria-modal="true" aria-label="Mock exam">
          <div className="exam-modal-card">
            <div className="exam-modal-header"><h2>YDS Deneme Sınavı</h2><strong>{formattedTime}</strong><button onClick={() => setExamOpen(false)} aria-label="Sınavı kapat">×</button></div>
            <div className="exam-number-grid">{Array.from({length:80}, (_, i) => <button className={i < 12 ? "answered" : ""} key={i}>{i + 1}</button>)}</div>
            <p className="exam-modal-note">Bu oturumda sınav sürelayıcısı ve 80 soruluk soru paneli aktif edilir.</p>
            <button className="finish-button" onClick={() => setExamOpen(false)}>Sınavı Bitir</button>
          </div>
        </div>
      )}
    </div>
  );
}
