import React, { useState, useEffect } from 'react';
import { TRIVIA_QUESTIONS, BINGO_CELLS } from '../lib/sedonaData.js';
import {
  getPlayState,
  recordTriviaScore,
  toggleBingoCell,
  upvoteJukeboxSong,
  addJukeboxSong,
  postLiveBlessing,
} from '../lib/companionStore.js';
import { DoubleHappinessSeal, CelebrationBurst } from './Illustrations.jsx';

const WINNING_LINES = [
  ['b0', 'b1', 'b2'],
  ['b3', 'b4', 'b5'],
  ['b6', 'b7', 'b8'],
  ['b0', 'b3', 'b6'],
  ['b1', 'b4', 'b7'],
  ['b2', 'b5', 'b8'],
  ['b0', 'b4', 'b8'],
  ['b2', 'b4', 'b6'],
];

export function PlayArcade({ session, onNotify }) {
  const [subTab, setSubTab] = useState('trivia'); // trivia | bingo | jukebox
  const [playState, setPlayState] = useState(() => getPlayState(session.key));

  // Trivia state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Jukebox & blessings state
  const [newSong, setNewSong] = useState('');
  const [newBlessing, setNewBlessing] = useState('');
  const [upvotedIds, setUpvotedIds] = useState(new Set());

  useEffect(() => {
    setPlayState(getPlayState(session.key));
  }, [session.key]);

  const currentQ = TRIVIA_QUESTIONS[qIndex];
  const checkedSet = new Set(playState.bingoChecked || ['b4']);
  const bingoCount = WINNING_LINES.filter((line) => line.every((id) => checkedSet.has(id))).length;

  function handleAnswer(idx) {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const nextScore = idx === currentQ.answerIndex ? score + 1 : score;
    setScore(nextScore);
  }

  function handleNextQuestion() {
    if (qIndex + 1 < TRIVIA_QUESTIONS.length) {
      setQIndex(qIndex + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
      const updated = recordTriviaScore({
        accountKey: session.key,
        guestName: session.fullName,
        score,
        total: TRIVIA_QUESTIONS.length,
      });
      setPlayState(updated);
      onNotify?.(`Score ${score}/${TRIVIA_QUESTIONS.length} posted to Leaderboard!`);
    }
  }

  function restartTrivia() {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  }

  function handleBingoToggle(cellId) {
    const prevLines = bingoCount;
    const next = toggleBingoCell({ accountKey: session.key, cellId });
    setPlayState(next);
    const nextSet = new Set(next.bingoChecked || ['b4']);
    const nextLines = WINNING_LINES.filter((line) => line.every((id) => nextSet.has(id))).length;
    if (nextLines > prevLines) {
      onNotify?.('囍 BINGO! Show your card at Cocktail Hour!');
    }
  }

  function handleUpvote(songId) {
    if (upvotedIds.has(songId)) return;
    setUpvotedIds(new Set([...upvotedIds, songId]));
    setPlayState(upvoteJukeboxSong({ accountKey: session.key, songId }));
    onNotify?.('Song upvoted for the DJ!');
  }

  function handleAddSong(e) {
    e.preventDefault();
    if (!newSong.trim()) return;
    setPlayState(
      addJukeboxSong({
        accountKey: session.key,
        title: newSong,
        requestedBy: session.fullName,
      })
    );
    setNewSong('');
    onNotify?.('Added to the Dance Floor Queue!');
  }

  function handleAddBlessing(e) {
    e.preventDefault();
    if (!newBlessing.trim()) return;
    setPlayState(
      postLiveBlessing({
        accountKey: session.key,
        author: session.fullName,
        text: newBlessing,
      })
    );
    setNewBlessing('');
    onNotify?.('Posted to Tommy & Maxine’s Blessings Wall!');
  }

  return (
    <div className="hub-stack">
      <div className="hub-intro-card">
        <p className="kicker">Cocktail Hour &amp; Reception Fun</p>
        <h2>Play &amp; Celebrate Together</h2>
        <p style={{ color: 'var(--ink-soft)', marginTop: 6, fontSize: '0.92rem' }}>
          Challenge other guests during cocktail hour, complete Tlaquepaque Bingo, upvote dance-floor
          tracks, and sign Tommy &amp; Maxine’s live Blessings Wall.
        </p>

        <div className="tag-row" style={{ marginTop: 14 }}>
          {[
            ['trivia', 'Couple Trivia'],
            ['bingo', `Cocktail Bingo (${checkedSet.size}/9)`],
            ['jukebox', 'DJ Jukebox & Blessings'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`diet-tag ${subTab === key ? 'selected' : ''}`}
              onClick={() => setSubTab(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* GAME 1: COUPLE TRIVIA */}
      {subTab === 'trivia' && (
        <div className="form-grid-2">
          <div className="concierge-card">
            <div className="concierge-card-head">
              <div>
                <p className="kicker">Tommy &amp; Maxine Trivia</p>
                <h3>
                  {finished
                    ? 'Your Final Score'
                    : `Question ${qIndex + 1} of ${TRIVIA_QUESTIONS.length}`}
                </h3>
              </div>
              <span className="prefill-pill">Score: {score}</span>
            </div>

            {!finished ? (
              <div>
                <p style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 14 }}>
                  {currentQ.question}
                </p>
                <div className="trivia-options">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOpt === idx;
                    const isCorrect = idx === currentQ.answerIndex;
                    let cls = 'trivia-opt';
                    if (selectedOpt !== null) {
                      if (isCorrect) cls += ' correct';
                      else if (isPicked) cls += ' wrong';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        onClick={() => handleAnswer(idx)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <div className="trivia-feedback">
                    <p>
                      <strong>
                        {selectedOpt === currentQ.answerIndex ? 'Spot on!' : 'Good guess!'}
                      </strong>{' '}
                      {currentQ.funFact}
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: 12 }}
                      onClick={handleNextQuestion}
                    >
                      {qIndex + 1 < TRIVIA_QUESTIONS.length ? 'Next Question →' : 'See Results →'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '14px 4px' }}>
                <div style={{ position: 'relative', display: 'inline-flex', justifyContent: 'center', marginBottom: 10 }}>
                  <CelebrationBurst active={finished} />
                  <DoubleHappinessSeal size={54} stamped />
                </div>
                <div className="pass-code" style={{ fontSize: '2.4rem' }}>
                  {score} / {TRIVIA_QUESTIONS.length}
                </div>
                <p style={{ fontWeight: 600, marginTop: 4 }}>
                  {score === TRIVIA_QUESTIONS.length
                    ? 'Red Rock & Boba Royalty!'
                    : score >= 3
                      ? 'Certified Tlaquepaque VIP!'
                      : 'Ready for Cocktail Hour Warm-Up!'}
                </p>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-soft)', marginTop: 6 }}>
                  Your score is posted on the guest leaderboard as <strong>{session.fullName}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 14 }}
                  onClick={restartTrivia}
                >
                  Play Again
                </button>
              </div>
            )}
          </div>

          <div className="concierge-card">
            <p className="kicker">Live Guest Standings</p>
            <h3 style={{ fontSize: '1.4rem', marginTop: 3, marginBottom: 12 }}>
              Trivia Leaderboard
            </h3>
            <div className="leaderboard-list">
              {playState.leaderboard.map((row, idx) => (
                <div
                  key={row.id}
                  className={`leaderboard-row ${row.guestName === session.fullName ? 'me' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="rank-dot">{idx + 1}</span>
                    <strong>{row.guestName}</strong>
                  </div>
                  <span className="prefill-pill">
                    {row.score}/{row.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* GAME 2: COCKTAIL HOUR BINGO */}
      {subTab === 'bingo' && (
        <div className="concierge-card">
          <div className="concierge-card-head">
            <div>
              <p className="kicker">Interactive Scavenger Hunt</p>
              <h3>Tlaquepaque Wedding Bingo</h3>
            </div>
            {bingoCount > 0 ? (
              <span className="status-badge status-attending">
                囍 BINGO × {bingoCount}!
              </span>
            ) : (
              <span className="prefill-pill">Tap squares as you complete them</span>
            )}
          </div>

          <div className="bingo-grid">
            {BINGO_CELLS.map((cell) => {
              const done = checkedSet.has(cell.id);
              return (
                <button
                  key={cell.id}
                  type="button"
                  className={`bingo-cell ${done ? 'done' : ''}`}
                  onClick={() => handleBingoToggle(cell.id)}
                >
                  <span className="bingo-check">{done ? '✓' : '○'}</span>
                  <strong>{cell.title}</strong>
                  <span>{cell.sub}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME 3: LIVE JUKEBOX & BLESSINGS WALL */}
      {subTab === 'jukebox' && (
        <div className="form-grid-2">
          <div className="concierge-card">
            <p className="kicker">Dance Floor Queue</p>
            <h3 style={{ fontSize: '1.4rem', marginTop: 3, marginBottom: 12 }}>
              Upvote &amp; Request Songs
            </h3>

            <form onSubmit={handleAddSong} style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <input
                className="input"
                value={newSong}
                onChange={(e) => setNewSong(e.target.value)}
                placeholder="Add a song (Artist — Title)"
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ whiteSpace: 'nowrap' }}>
                Add
              </button>
            </form>

            <div className="leaderboard-list">
              {playState.jukeboxSongs.map((song) => {
                const voted = upvotedIds.has(song.id);
                return (
                  <div key={song.id} className="leaderboard-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{song.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                        Requested by {song.requestedBy}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`code-chip ${voted ? 'voted' : ''}`}
                      onClick={() => handleUpvote(song.id)}
                    >
                      ▲ {song.votes}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="concierge-card">
            <p className="kicker">Digital Guestbook</p>
            <h3 style={{ fontSize: '1.4rem', marginTop: 3, marginBottom: 12 }}>
              Blessings Wall
            </h3>

            <form onSubmit={handleAddBlessing} style={{ marginBottom: 16 }}>
              <textarea
                className="textarea"
                style={{ minHeight: 74 }}
                value={newBlessing}
                onChange={(e) => setNewBlessing(e.target.value)}
                placeholder="Write a warm wish for Tommy & Maxine (Chúc trăm năm hạnh phúc · 百年好合)…"
              />
              <button type="submit" className="btn btn-sage btn-sm" style={{ marginTop: 8 }}>
                Post to Blessings Wall
              </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {playState.liveBlessings.map((b) => (
                <blockquote key={b.id} className="blessing-card">
                  <p>“{b.text}”</p>
                  <footer>— {b.author}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
