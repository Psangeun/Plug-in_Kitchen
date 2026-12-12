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
  position: relative;
  z-index: 4;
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
.header-actions { display: flex; align-items: center; gap: 8px; }
.settings summary {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e7eddf;
  color: inherit;
  font-size: 22px;
  cursor: pointer;
  list-style: none;
}
.settings summary::-webkit-details-marker { display: none; }
.settings summary:focus-visible { outline: 3px solid #8d50dd; outline-offset: 2px; }
.theme-options {
  position: absolute;
  top: calc(100% - 2px);
  right: 12px;
  min-width: 186px;
  margin: 0;
  padding: 7px 10px 10px;
  border: 1px solid #b5c6b9;
  border-radius: 12px;
  color: #203a34;
  background: #fffdf8;
  box-shadow: 0 5px 18px #15272338;
}
.theme-options legend {
  padding: 2px 7px;
  border-radius: 7px;
  background: #fffdf8;
  font-weight: 750;
}
.theme-options label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 5px;
  cursor: pointer;
}
.theme-options label:hover { background: #edf3ef; }
.theme-options input { accent-color: #245848; }
dialog[data-theme="modern"] {
  color: #203143;
  background: #f3f6f8;
}
dialog[data-theme="modern"] :is(.close, .settings summary) { background: #e1e9ef; }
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
.board { left: 34%; top: 43%; width: 29%; height: 13%; }
.burner { top: 45%; width: 16%; height: 14%; }
.left-burner { left: 67%; }
.right-burner { left: 83%; }
.burner:disabled { opacity: 0; pointer-events: none; }
.burner:not(:disabled) { border-color: #ffedb6; box-shadow: inset 0 -23px 17px -14px #322713, 0 0 13px #ffe394ad; }
.spot:disabled { opacity: 1; }
dialog[data-phase="menu"] .spot,
dialog[data-phase="place"] .spot,
dialog[data-phase="load"] .spot,
dialog[data-phase="cook"] .spot,
dialog[data-phase="done"] .spot { color: transparent; text-shadow: none; box-shadow: none; }
.spot:not(:disabled) { border-color: #fff9; background: #286e531a; }
.spot:not(:disabled):hover { background: #286e533d; }
.work { padding: 13px 18px 20px; min-height: 106px; }
.dining-table {
  margin-bottom: 13px;
  color: #553625;
}
.dining-table h2 { font-size: 13px; margin: 0 0 6px 5px; }
.table-top {
  border: 1px solid #aa7048;
  border-bottom: 6px solid #9c6243;
  border-radius: 23px;
  padding: 10px 8px;
  background: repeating-linear-gradient(2deg, #fff0 0 13px, #9b573022 14px 15px),
    linear-gradient(#f4d3a2, #deb080);
  box-shadow: 0 3px 6px #64401c33;
}
dialog[data-theme="modern"] .dining-table { color: #273b4b; }
dialog[data-theme="modern"] .table-top {
  border-color: #81919d;
  background: linear-gradient(165deg, #f2f7f8 30%, #dde6ea 31% 33%, #e8f0f2 34% 75%, #d2dce2);
}
.shared-setting {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.55fr) minmax(0, 1fr);
  align-items: center;
  gap: 4px;
}
.shared-setting:not(:has(li)), .individual-dishes:empty { display: none; }
.shared-setting:not(:has(.shared-dishes li)) { grid-template-columns: 1fr 1fr; }
.shared-setting:not(:has(.shared-dishes li)) .shared-dishes { display: none; }
.dishes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 5px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.side-dishes { flex-direction: column; align-items: center; }
.individual-dishes { gap: 9px; }
.shared-setting:has(li) + .individual-dishes:not(:empty) { margin-top: 12px; }
.dishes li {
  min-width: 0;
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 5px;
  text-align: center;
  font-size: 11px;
  font-weight: 650;
  animation: plate-dish .38s ease-out both;
}
.individual-dishes li {
  width: min(100px, 46%);
  padding: 7px 4px 5px;
  border-radius: 10px;
  background: #ffe6c690;
  box-shadow: inset 0 0 0 1px #925e4122;
}
dialog[data-theme="modern"] .individual-dishes li { background: #859ead38; }
.dish-plate {
  display: grid;
  place-items: center;
  width: 61px;
  height: 41px;
  border: 2px solid #fffbef;
  border-radius: 50%;
  background: radial-gradient(ellipse, #fffdf6 55%, #ccbea6 57%, #f6e9d2 60%);
  box-shadow: 0 3px 3px #48301f55;
  font-size: 25px;
  line-height: 1;
}
.dish-plate.bowl { width: 55px; border-bottom: 5px solid #a56647; }
.shared-dishes .dish-plate {
  width: 57px;
  height: 45px;
  border: 3px solid #55382b;
  background: radial-gradient(ellipse, #765247 52%, #382821 58%);
}
.side-dishes .dish-plate { width: 49px; height: 34px; font-size: 19px; }
dialog[data-theme="modern"] .dish-plate:not(.bowl) { border-color: #fff; background: #e6eef0; }
.dish-plate[data-filling="fried-egg"]::before,
.dish-plate[data-filling="omelet"]::before {
  content: '';
  width: 65%;
  height: 57%;
  box-shadow: 0 1px 2px #78462270;
}
.dish-plate[data-filling="fried-egg"]::before {
  border-radius: 44% 58% 54% 43%;
  background: radial-gradient(circle at 48% 48%, #ffbd32 0 31%, #e3a52c 32% 35%, #fff8db 37%);
}
.dish-plate[data-filling="omelet"]::before {
  border-radius: 25%;
  transform: rotate(-12deg);
  background: repeating-linear-gradient(90deg, #ffdb70 0 24%, #cf912d 25% 30%);
}

.dish-plate:is([data-filling="butter-toast"], [data-filling="jam-toast"])::before {
  content: '';
  width: 49%;
  height: 68%;
  border: 2px solid #ab602a;
  border-radius: 42% 42% 16% 16%;
  background: radial-gradient(ellipse at 48% 48%, #fff0a0 0 32%, #e8ac62 39%);
  transform: rotate(-12deg);
}
.dish-plate[data-filling="jam-toast"]::before {
  background: radial-gradient(ellipse, #af3155 0 45%, #ebb46c 51%);
}
.dish-plate[data-filling="cream-pasta"]::before {
  content: '';
  width: 67%;
  height: 69%;
  border-radius: 50%;
  background: radial-gradient(circle at 26% 43%, #b48258 0 9%, transparent 12%),
    radial-gradient(circle at 68% 62%, #996e46 0 7%, transparent 10%),
    repeating-radial-gradient(ellipse, #ffefcd 0 3px, #dabc83 4px 5px);
}
@keyframes plate-dish {
  from { opacity: 0; transform: translateY(-13px) scale(.92); }
  to { opacity: 1; transform: none; }
}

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
  inset: 18% 3% 24%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3%;
  pointer-events: none;
}
.ingredient-pile {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 0;
  height: 100%;
  min-width: 0;
}
.ingredient-pile.next { filter: drop-shadow(0 0 3px #fffbc5); }
.ingredient-pile.just-prepared { animation: chop .24s ease-out; }
@keyframes chop {
  30% { transform: translateY(-4px) scale(1.22); }
}
.board-piece {
  display: block;
  font-size: clamp(14px, 5vw, 28px);
  line-height: 1;
  text-shadow: none;
  filter: drop-shadow(0 2px 1px #50251373);
}
.board-piece.sliced { font-size: clamp(7px, 1.9vw, 11px); }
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
  width: 28%;
  height: 42%;
  border-radius: 44% 29% 35% 22%;
}
.vessel, .pour {
  display: none;
  position: absolute;
  pointer-events: none;
}
.vessel {
  left: 70%;
  top: 43%;
  width: 13%;
  height: 7.5%;
  z-index: 1;
  border: 2px solid #a57131;
  border-radius: 22% 22% 37% 37% / 24% 24% 31% 31%;
  background: linear-gradient(110deg, #ffe58a, #f2b844 62%, #c48b30);
  box-shadow: inset 4px 0 6px #fff4be, 0 4px 4px #4d351b77;
}
.vessel::before {
  content: '';
  position: absolute;
  inset: -17% -2% auto;
  height: 36%;
  border: 2px solid #bf8c3c;
  border-radius: 50%;
  background: #685344;
}
.vessel::after {
  content: '';
  position: absolute;
  top: 18%;
  left: -18%;
  width: 17%;
  height: 18%;
  border: 2px solid #aa7228;
  border-radius: 50%;
  background: #f8cb64;
}
dialog[data-vessel="pan"] .vessel {
  left: 84.5%;
  top: 46%;
  width: 12.5%;
  height: 4.6%;
  border-color: #42382e;
  background: linear-gradient(120deg, #837463, #473d35);
  box-shadow: inset 4px 0 6px #aa9a80, 0 4px 4px #4d351b77;
}
dialog[data-vessel="pan"] .vessel::before {
  height: 55%;
  background: #49413b;
  border-color: #807465;
}
dialog[data-vessel="pan"] .vessel::after {
  top: 3%;
  left: 91%;
  width: 43%;
  height: 26%;
  border-radius: 20px;
  border-color: #674121;
  background: #925c35;
  transform: rotate(-25deg);
  transform-origin: left;
}
.grip { display: none; }
dialog[data-theme="modern"][data-vessel="pot"] .vessel {
  border-color: #596671;
  border-radius: 15% 15% 23% 23% / 12% 12% 19% 19%;
  background: linear-gradient(100deg, #5e6b76, #eff5f7 23%, #b7c5ce 55%, #7d8c99 87%, #d3dfe4);
  box-shadow: inset 0 -3px 0 #59667288, 0 4px 6px #1f293978;
}
dialog[data-theme="modern"][data-vessel="pot"] .vessel::before {
  border-color: #cbd6db;
  background: #293844;
}
dialog[data-theme="modern"][data-vessel="pot"] .vessel::after,
dialog[data-theme="modern"][data-vessel="pot"] .grip {
  position: absolute;
  top: 16%;
  width: 19%;
  height: 30%;
  border: 2px solid #3d4d5a;
  border-radius: 3px;
  background: #222e36;
}
dialog[data-theme="modern"][data-vessel="pot"] .grip { right: -19%; display: block; }
dialog[data-theme="modern"][data-vessel="pan"] .vessel {
  border-color: #283b4c;
  border-radius: 14% 14% 26% 26%;
  background: linear-gradient(#6d859b, #30485b 70%);
  box-shadow: inset 0 2px 0 #bed0dd, 0 4px 5px #1f293975;
}
dialog[data-theme="modern"][data-vessel="pan"] .vessel::before {
  border-color: #8598a6;
  border-radius: 22%;
  background: #1d242d;
}
dialog[data-theme="modern"][data-vessel="pan"] .vessel::after {
  border-color: #344452;
  background: linear-gradient(to right, #d7e1e7 0 22%, #596d7d 22% 34%, #253544 34%);
}
dialog[data-phase="place"] .vessel,
dialog[data-phase="load"] .vessel,
dialog[data-phase="cook"] .vessel,
dialog:is([data-phase="drain"], [data-phase="pan-ready"]) .vessel { display: block; }
dialog[data-phase="place"] .vessel { animation: set-down .36s ease-out; }
@keyframes set-down {
  from { transform: translateY(-110%); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
.food {
  display: none;
  position: absolute;
  z-index: 1;
  left: 7%;
  top: -10%;
  width: 86%;
  height: 28%;
  border-radius: 50%;
  background: radial-gradient(circle at 28% 40%, #fff3cc 0 10%, transparent 12%),
    radial-gradient(circle at 64% 55%, #ef8839 0 13%, transparent 15%), #bd4e28;
}
dialog[data-filling="fried-rice"] .food {
  background: radial-gradient(circle at 35% 48%, #e2773e 0 9%, transparent 11%),
    radial-gradient(circle at 71% 59%, #71a44c 0 7%, transparent 9%), #f6ba64;
}
dialog[data-filling="omelet"] .food { background: #ffda5f; }
dialog[data-filling="fried-egg"] .food {
  left: 16%;
  width: 68%;
  border-radius: 46% 55% 40% 50%;
  background: radial-gradient(circle at 50% 50%, #ffbc2b 0 24%, #fff9e7 28%);
}
dialog[data-filling="omelet"][data-phase="done"] .food {
  left: 18%;
  width: 64%;
  border-radius: 28%;
  background: repeating-linear-gradient(90deg, #f9cf58 0 13%, #dd9f33 14% 17%);
}
dialog[data-vessel="pan"] .food { height: 40%; }
dialog[data-phase="cook"] .food,
dialog[data-phase="drain"] .food { display: block; }
dialog[data-phase="load"] .pour {
  display: block;
  z-index: 2;
  top: 36%;
  left: 73%;
  font-size: clamp(16px, 4vw, 26px);
  animation: pour .6s ease-in both;
}
dialog[data-vessel="pan"] .pour { top: 39%; left: 88%; }
@keyframes pour {
  from { transform: translate(-75%, -20%) rotate(-20deg); }
  68% { opacity: 1; }
  to { transform: translateY(110%) rotate(20deg); opacity: 0; }
}
.steam {
  display: none;
  position: absolute;
  z-index: 2;
  top: -39%;
  left: 43%;
  width: 14px;
  height: 23px;
  border-radius: 70%;
  color: #fff;
  background: currentColor;
  box-shadow: 13px 5px 0 -3px currentColor, -11px 8px 0 -4px currentColor;
  filter: blur(4px);
  animation: steam 1s ease-out infinite;
}
dialog[data-phase="cook"] .steam { display: block; }
@keyframes steam {
  from { transform: translateY(10px) scale(.6); opacity: .9; }
  to { transform: translateY(-23px) scale(1.4); opacity: 0; }
}
.fridge {
  left: 1%;
  top: 17%;
  width: 26%;
  height: 65%;
}
.fridge:disabled {
  pointer-events: none;
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  color: transparent;
  text-shadow: none;
}
.fridge:not(:disabled) {
  border-color: #ffedb6;
  box-shadow: inset 0 -27px 17px -14px #142d2c, 0 0 12px #ffe394ad;
}
.fridge-item {
  display: none;
  position: absolute;
  top: 36%;
  left: 30%;
  width: 40%;
  aspect-ratio: 1;
  place-items: center;
  border-radius: 50%;
  background: #fff5d7;
  color: #4c2c1f;
  box-shadow: 0 3px 10px #1c30254a;
  font-size: clamp(17px, 5vw, 30px);
  text-shadow: none;
}
dialog[data-vessel="toaster"][data-phase="finish"] .fridge-item {
  display: grid;
  animation: plate-dish .38s ease-out both;
}
.toaster {
  left: 29%;
  top: 44%;
  width: 9%;
  height: 8.5%;
  z-index: 2;
  box-shadow: none;
}
.toaster:disabled { pointer-events: none; background: transparent; border-color: transparent; }
.toaster-body {
  position: absolute;
  inset: 26% 3% 4%;
  border: 1px solid #926245;
  border-radius: 23% 23% 15% 15%;
  background: linear-gradient(#fff0b9 0 21%, #eab66f 30%, #cb814c 93%);
  box-shadow: 0 3px 3px #34272055;
}
.toaster-body::before, .toaster-body::after {
  content: '';
  position: absolute;
  border-radius: 99px;
}
.toaster-body::before { inset: 8% 17% auto; height: 12%; background: #624035; }
.toaster-body::after { right: 12%; bottom: 15%; width: 13%; aspect-ratio: 1; background: #725345; }
dialog[data-theme="modern"] .toaster-body {
  background: linear-gradient(#e1e9ee 0 22%, #94a7b3 32%, #516673 92%);
  border-color: #53646f;
  border-radius: 13%;
}
dialog[data-theme="modern"] .toaster-body::before { background: #243039; }
dialog[data-vessel="toaster"][data-phase="cook"] .toaster-body::after {
  background: #ff9b45;
  box-shadow: 0 0 4px #ffb970;
}
.toast-slice {
  display: none;
  position: absolute;
  left: 24%;
  top: -18%;
  width: 52%;
  height: 53%;
  border: 2px solid #a9632d;
  border-radius: 40% 40% 12% 12%;
  background: #edb86b;
}
dialog[data-vessel="toaster"]:is([data-phase="load"], [data-phase="fridge"], [data-phase="finish"], [data-phase="finishing"]) .toast-slice { display: block; }
dialog[data-vessel="toaster"][data-phase="load"] .toast-slice { animation: toast-drop .62s ease-in both; }
dialog[data-vessel="toaster"][data-phase="fridge"] .toast-slice { animation: toast-pop .35s ease-out both; }
@keyframes toast-drop { from { transform: translateY(-25%); } to { transform: translateY(95%); opacity: 0; } }
@keyframes toast-pop { from { transform: translateY(85%); } 65% { transform: translateY(-25%); } }
dialog[data-filling="butter-toast"]:is([data-phase="finishing"]) .toast-slice {
  background: radial-gradient(ellipse, #fff0a0 0 33%, #edb86b 38%);
}
dialog[data-filling="jam-toast"]:is([data-phase="finishing"]) .toast-slice {
  background: radial-gradient(ellipse, #aa2248 0 50%, #edb86b 56%);
}
dialog[data-vessel="toaster"] :is(.vessel, .pour) { display: none; }
.recipe-select {
  flex: 1 1 150px;
  min-width: 0;
  min-height: 40px;
  padding: 6px 8px;
  border: 1px solid #b5c6b9;
  border-radius: 10px;
  color: inherit;
  background: #fffdf8;
  font: inherit;
}
.recipe-select:focus-visible { outline: 3px solid #8d50dd; outline-offset: 2px; }
.actions .recipe-back { margin-left: auto; }
dialog:is([data-phase="finish"], [data-phase="finishing"]) .spot:not(.toaster) {
  color: transparent;
  text-shadow: none;
  box-shadow: none;
}
dialog[data-vessel="pan"]:is([data-phase="finish"], [data-phase="finishing"]) :is(.vessel, .food) { display: block; }
dialog[data-vessel="pan"][data-phase="finishing"] .food { animation: flip .6s ease-in-out; }
@keyframes flip { 50% { transform: translateY(-85%) rotateX(180deg); } to { transform: rotateX(360deg); } }
dialog[data-filling="doenjang"] .food {
  background: radial-gradient(circle at 25% 42%, #e7c8a0 0 9%, transparent 12%), radial-gradient(circle at 65% 55%, #91a752 0 13%, transparent 16%), #9e602d;
}
dialog[data-filling="pasta-water"] .food {
  background: repeating-radial-gradient(ellipse, #f6d48a 0 2px, #b5d6d7 3px 5px, #dfb767 6px 7px);
}
dialog[data-filling="ramen"] .food, dialog[data-filling="pasta"] .food {
  background: repeating-radial-gradient(ellipse, #e58b32 0 2px, #f2c668 3px 4px, #b9502b 5px 6px);
}
dialog[data-filling="cream-pasta"] .food {
  background: radial-gradient(circle at 35% 40%, #ab825d 0 12%, transparent 14%),
    repeating-radial-gradient(ellipse, #f4e0aa 0 2px, #fff3d7 3px 5px, #dabb83 6px 7px);
}
dialog[data-filling="curry"] .food {
  background: radial-gradient(circle at 67% 40%, #f68e36 0 10%, transparent 13%), radial-gradient(circle at 28% 49%, #efc971 0 15%, transparent 18%), #c0862c;
}
dialog[data-filling="pancake"] .food {
  left: 18%; width: 64%;
  background: radial-gradient(ellipse, #f8d799, #ce8338 82%);
}
dialog[data-filling="french-toast"] .food {
  left: 22%; width: 56%; border-radius: 24%;
  background: radial-gradient(ellipse, #eab965, #b46b30 85%);
}
dialog[data-filling="sausage"] .food {
  left: 19%; width: 62%; border-radius: 99px;
  background: repeating-linear-gradient(110deg, #b15535 0 7px, #723a2c 8px 9px);
}
.chop-view {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 3;
  align-content: center;
  gap: 8%;
  padding: 8% 7%;
  background: linear-gradient(#522b1794, #4a291b70 45%, #452411ba);
}
dialog[data-phase="chopping"] .scene { overflow: hidden; }
dialog[data-phase="chopping"] .scene > img {
  transform-origin: 49% 50%;
  animation: zoom-counter .27s ease-out both;
}
dialog[data-phase="chopping"] .chop-view { display: grid; }
dialog[data-phase="chopping"] .dining-table { display: none; }
@keyframes zoom-counter { to { transform: scale(2.4); filter: blur(2px); } }
.chop-heading {
  justify-self: center;
  display: grid;
  gap: 1px;
  min-width: 44%;
  padding: 6px 14px;
  text-align: center;
  color: #402b22;
  background: #fff7e8;
  border-radius: 15px;
  box-shadow: 0 4px 16px #3620164d;
}
.chop-ingredient { font-size: clamp(16px, 5vw, 25px); }
.chop-steps { font-size: 13px; }
.chop-board {
  position: relative;
  width: 100%;
  aspect-ratio: 1.8;
  border: 3px solid #f7d697;
  border-bottom: 9px solid #a76b3b;
  border-radius: 19% 19% 12% 12% / 20% 20% 14% 14%;
  background: repeating-linear-gradient(4deg, #bb713500 0 12px, #bb71352e 13px 15px),
    linear-gradient(150deg, #f8d9a0, #deb173);
  box-shadow: inset 0 0 0 7px #c4885059, 0 15px 23px #30170d77;
  transform-origin: center;
  animation: board-closeup .28s ease-out both;
}
@keyframes board-closeup {
  from { transform: translateY(5%) scale(.36); opacity: .6; }
  to { transform: none; opacity: 1; }
}
.chop-board:active { box-shadow: inset 0 0 0 7px #c4885059, 0 10px 18px #30170d77; }
dialog[data-theme="modern"] .chop-board {
  border-color: #b8a18a;
  border-bottom-color: #685446;
  background: repeating-linear-gradient(4deg, #ead4b400 0 14px, #e6cc9c26 15px 17px),
    linear-gradient(149deg, #b5936e, #927456);
  box-shadow: inset 0 0 0 7px #624a364d, 0 15px 23px #1c1c1f77;
}
.chop-pieces {
  position: absolute;
  inset: 10% 11% 13%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3%;
}
.chop-pieces .board-piece { font-size: clamp(29px, 12vw, 76px); }
.chop-pieces .board-piece.whole { scale: var(--remaining, 1); }
.chop-pieces .board-piece.sliced {
  font-size: clamp(19px, 7vw, 44px);
  animation: piece-settle .18s ease-out both;
}
.chop-pieces .kimchi { width: 40%; height: 55%; max-height: none; }
.chop-pieces .kimchi.sliced { width: 15%; height: 39%; }
@keyframes piece-settle { from { translate: 0 -15%; opacity: .55; } }
.chop-tool {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}
.knife {
  width: 42%;
  height: 16%;
  right: 4%;
  top: 16%;
  transform: rotate(-15deg);
  transform-origin: 85% 50%;
}
.knife::before, .knife::after { content: ''; position: absolute; inset-block: 0; }
.knife::before {
  left: 0;
  width: 71%;
  border-radius: 60% 0 10% 8%;
  background: linear-gradient(#8996a0 0 14%, #e9f1f7 18% 75%, #b5c6d0 81% 90%, #fff);
  box-shadow: 0 2px 3px #46352880;
}
.knife::after {
  right: 0;
  width: 32%;
  border-radius: 4px 32% 32% 4px;
  background: linear-gradient(#72544b, #30272a);
  box-shadow: 0 2px 3px #46352880;
}
.knife.strike { animation: knife-strike .24s ease-out; }
@keyframes knife-strike {
  48% { transform: translate(-16%, 98%) rotate(6deg); }
}
.egg-tap.strike {
  left: 48%;
  top: 31%;
  height: 22%;
  width: 2px;
  border-radius: 2px;
  background: #fff3d2;
  box-shadow: 0 0 8px 3px #ffe273af;
  animation: egg-tap .25s ease-out both;
}
@keyframes egg-tap {
  from { transform: rotate(32deg) scale(.1); opacity: 1; }
  to { transform: rotate(32deg) scale(1.8); opacity: 0; }
}

.fridge-view, .stir-view {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 3;
  gap: 7%;
  align-content: center;
  padding: 8% 10%;
}
dialog[data-phase="fridge-open"] .fridge-view,
dialog[data-phase="stir"] .stir-view { display: grid; }
dialog:is([data-phase="fridge-open"], [data-phase="stir"]) .dining-table { display: none; }
.fridge-view {
  color: #223e4a;
  background: linear-gradient(135deg, #9bc0cb, #e9faff 45%, #afc8cf);
  box-shadow: inset 0 0 0 8px #ffffff70;
}
.fridge-view h2 { text-align: center; }
.fridge-shelves {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 14px;
  padding: 6%;
  border: 4px solid #f5fdff;
  border-radius: 15px;
  box-shadow: inset 0 0 13px #285e7428, 0 7px 12px #4b798c38;
  background: #eafaff;
  animation: board-closeup .28s ease-out both;
}
.fridge-pick {
  display: grid;
  justify-items: center;
  min-height: 55px;
  padding: 3px 0 6px;
  color: #223e4a;
  font-weight: 700;
  border: 0;
  border-bottom: 4px solid #acc9d4;
  border-radius: 8px;
  background: linear-gradient(transparent, #d9eef4);
}
.fridge-pick:hover { background: #b8e3ec; }
.fridge-pick span { font-size: clamp(22px, 8vw, 48px); line-height: 1.17; }
.stir-view {
  justify-items: center;
  color: #513020;
  background: linear-gradient(150deg, #f1d2a2, #b78259 75%);
}
dialog[data-theme="modern"] .stir-view {
  color: #273b4b;
  background: linear-gradient(150deg, #d9e6ea, #8c9da9 75%);
}
.stir-heading {
  display: grid;
  justify-items: center;
  padding: 6px 17px;
  background: #fff9e9;
  border-radius: 14px;
}
.stir-title { font-size: clamp(15px, 5vw, 23px); }
.stir-steps { font-size: 13px; }
.stir-pot {
  position: relative;
  width: min(78%, 254px);
  aspect-ratio: 1;
  border: 8px solid #8d5034;
  border-radius: 50%;
  background: #eaa65d;
  box-shadow: 0 11px 0 #78432e, 0 19px 22px #442a2865;
  touch-action: none;
  animation: board-closeup .27s ease-out both;
}
dialog[data-theme="modern"] .stir-pot {
  border-color: #5d6977;
  background: #aab3bb;
  box-shadow: 0 11px 0 #3c4651, 0 19px 22px #25303765;
}
.stir-soup {
  position: absolute;
  inset: 5%;
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 29% 27%, #f7dc98 0 5%, transparent 7%),
    radial-gradient(ellipse at 67% 36%, #e4bb7f 0 7%, transparent 9%),
    radial-gradient(ellipse at 51% 76%, #9ea657 0 5%, transparent 7%),
    repeating-radial-gradient(ellipse, #b84628 0 11%, #d36037 12% 19%);
  transform: rotate(var(--turn, 0deg));
  transition: transform .27s ease-out;
}
dialog[data-filling="curry"] .stir-soup { filter: hue-rotate(19deg) saturate(.84); }
dialog[data-filling="doenjang"] .stir-soup { filter: hue-rotate(12deg) saturate(.65); }
dialog[data-filling="ramen"] .stir-soup { filter: hue-rotate(8deg) brightness(1.16); }
.stir-spoon {
  position: absolute;
  top: -9%;
  left: 43%;
  width: 14%;
  height: 59%;
  transform-origin: center 100%;
  transform: rotate(calc(28deg + var(--turn, 0deg)));
  transition: transform .27s ease-out;
}
.stir-spoon::before, .stir-spoon::after { content: ''; position: absolute; background: linear-gradient(90deg, #93603a, #d7a879, #a8724a); }
.stir-spoon::before { inset: 0 32% 26%; border-radius: 10px; }
.stir-spoon::after { inset: auto 7% 0; height: 35%; border-radius: 48%; }
@media (prefers-reduced-motion: reduce) {
  .stir-soup, .stir-spoon { transition: none; }
  .ingredient-pile.just-prepared,
  dialog[data-phase="chopping"] .scene > img,
  .fridge-shelves, .stir-pot,
  .chop-board, .chop-pieces .board-piece.sliced, .knife.strike, .egg-tap.strike,
  .dishes li,
  dialog .fridge-item,
  dialog[data-phase="place"] .vessel,
  dialog[data-phase="load"] .pour,
  dialog .toast-slice, dialog .food, .steam { animation: none !important; }
}
`;
