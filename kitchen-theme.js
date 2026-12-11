const zetaKitchenTheme = `
:host { color-scheme: light; }
* { box-sizing: border-box; }
dialog {
  width: min(96vw, 540px);
  max-height: 94dvh;
  padding: 0;
  border: 0;
  border-radius: 24px;
  color: #203a34;
  background: #fff9ed;
  box-shadow: 0 24px 80px #0008;
  font: 15px/1.45 system-ui, sans-serif;
}
dialog::backdrop { background: #12121bd4; }
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px;
}
h1, h2, p { margin: 0; }
h1 { font-size: 23px; }
h2 { font-size: 17px; width: 100%; }
button, textarea { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: default; opacity: .46; }
button:focus-visible { outline: 3px solid #8d50dd; outline-offset: 2px; }
.close {
  border: 0;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  background: #e7eddf;
  color: inherit;
  font-size: 24px;
}
.scene { position: relative; background: #cae2d0; }
.scene img { display: block; width: 100%; aspect-ratio: 1; }
.spot {
  position: absolute;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  border: 2px solid transparent;
  border-radius: 12px;
  padding: 4px 1px;
  color: white;
  background: transparent;
  font-size: clamp(10px, 2.6vw, 13px);
  font-weight: 800;
  text-shadow: 0 1px 3px #000;
}
.spot:hover, .spot[aria-pressed="true"] { border-color: #fff9; background: #286e5328; }
.spot { box-shadow: inset 0 -24px 16px -13px #102b26cf; }
.fridge { left: 1%; top: 16%; width: 28%; height: 67%; }
.board { left: 34%; top: 46%; width: 29%; height: 10%; }
.pot { left: 67%; top: 38%; width: 17%; height: 14%; }
.pan { left: 84%; top: 41%; width: 15%; height: 11%; }
.work { padding: 13px 18px 20px; min-height: 106px; }
.tray { color: #4c625a; font-size: 13px; margin-bottom: 8px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.actions p, textarea { width: 100%; }
.actions button {
  padding: 7px 12px;
  min-height: 40px;
  border: 1px solid #c1d4c1;
  border-radius: 10px;
  color: inherit;
  background: #edf4e7;
}
.actions button[aria-pressed="true"] { background: #c5e3be; border-color: #468060; }
.actions .primary { background: #245848; border-color: #245848; color: #fff; }
textarea { min-height: 65px; padding: 8px; color: inherit; background: #fff; }

.board-art {
  position: absolute;
  inset: 0 14% 29%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3%;
  pointer-events: none;
}
.board-piece {
  display: block;
  font-size: clamp(14px, 5vw, 28px);
  line-height: 1;
  text-shadow: none;
  filter: drop-shadow(0 2px 1px #50251373);
}
.board-piece.sliced { font-size: clamp(8px, 2.8vw, 15px); }
.board-piece.sliced:nth-child(2n) { transform: translateY(18%) rotate(-19deg); }
.board-piece.sliced:nth-child(2n + 1) { transform: translateY(-15%) rotate(16deg); }
.kimchi {
  width: 70%;
  height: 76%;
  max-height: 27px;
  border: 1px solid #ad4823;
  border-radius: 64% 32% 44% 50%;
  transform: rotate(-8deg);
  background:
    repeating-linear-gradient(164deg, transparent 0 4px, #b8432c 5px 6px, #f8cb7b 7px 8px, transparent 9px 11px),
    linear-gradient(105deg, #fff0ac 1%, #f5a856 32%, #e55e2c 65%, #bb3b27);
  box-shadow: inset 0 -3px 0 #b33d2880, inset 0 2px 0 #fff0b98f;
}
.kimchi.sliced {
  width: 16%;
  height: 57%;
  border-radius: 44% 29% 35% 22%;
}
.steam {
  display: none;
  position: absolute;
  top: 32%;
  left: 75%;
  width: 16px;
  height: 25px;
  border-radius: 70%;
  color: #fff;
  background: currentColor;
  box-shadow: 14px 5px 0 -3px currentColor, -12px 8px 0 -4px currentColor;
  filter: blur(4px);
  pointer-events: none;
  animation: steam 1.1s ease-out infinite;
}
dialog[data-cooking="pot"] .steam, dialog[data-cooking="pan"] .steam { display: block; }
dialog[data-cooking="pan"] .steam { top: 36%; left: 90%; }
@keyframes steam {
  from { transform: translateY(10px) scale(.6); opacity: .9; }
  to { transform: translateY(-23px) scale(1.4); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .steam { animation: none; opacity: .65; }
}
`;
