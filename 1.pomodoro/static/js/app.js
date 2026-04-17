// ポモドーロタイマー - エントリポイント
// Phase 0: 要素参照の確認のみ

document.addEventListener("DOMContentLoaded", () => {
  // 主要DOM要素の参照
  const elements = {
    timerMode: document.getElementById("timer-mode"),
    timerDisplay: document.getElementById("timer-display"),
    timerRingProgress: document.getElementById("timer-ring-progress"),
    btnStart: document.getElementById("btn-start"),
    btnPause: document.getElementById("btn-pause"),
    btnReset: document.getElementById("btn-reset"),
    statSessions: document.getElementById("stat-sessions"),
    statFocusTime: document.getElementById("stat-focus-time"),
  };

  console.log("ポモドーロタイマー: 初期化完了");
});
