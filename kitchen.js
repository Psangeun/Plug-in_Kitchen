(() => {
  const ingredients = {
    kimchi: { name: '김치', icon: '🥬' },
    tofu: { name: '두부', icon: '⬜' },
    pork: { name: '돼지고기', icon: '🥩' },
    rice: { name: '밥', icon: '🍚' },
    egg: { name: '달걀', icon: '🥚' },
    onion: { name: '양파', icon: '🧅' },
    scallion: { name: '대파', icon: '🌱' }
  };
  const recipes = {
    pot: [
      { name: '김치찌개', icon: '🍲', needs: ['kimchi', 'tofu', 'pork'] }
    ],
    pan: [
      { name: '김치볶음밥', icon: '🍛', needs: ['kimchi', 'rice'] },
      { name: '계란말이', icon: '🍳', needs: ['egg'], excludes: ['kimchi', 'rice', 'tofu', 'pork'] }
    ]
  };
  const cuttable = ['kimchi', 'tofu', 'pork', 'onion', 'scallion'];
  const menuLabels = [
    ['일기', 'diary'],
    ['엔딩', 'ending', 'endings'],
    ['이벤트컷', 'eventcut', 'eventcuts', 'eventscene', 'eventscenes']
  ];
  const menuHeadings = ['플러그인', 'plugin', 'plugins'];
  const composerSelector = 'textarea[name="message"], textarea[placeholder="내용 입력하기"], textarea[aria-label="Enter text"]';
  if (location.hostname === 'frame.pingpong.ai' && window === window.top) return;
  const clean = value => value.replace(/[\s-]+/g, '').toLowerCase();
  function findRecipe(station, vessel) {
    return recipes[station].find(recipe =>
      recipe.needs.every(id => vessel.added.has(id)) &&
      !recipe.excludes?.some(id => vessel.added.has(id)));
  }

  let route = location.pathname;
  let updateScheduled = false;

  function leavesMatching(labels, root = document) {
    return [...root.querySelectorAll('span, p, div, button, h1, h2, h3, h4, [role="heading"]')]
      .filter(node => node.getClientRects().length && labels.includes(clean(node.textContent)) &&
        ![...node.children].some(child => labels.includes(clean(child.textContent))));
  }

  function findPluginRow() {
    for (const heading of leavesMatching(menuHeadings)) {
      for (let sheet = heading.parentElement; sheet && sheet !== document.body; sheet = sheet.parentElement) {
        if (sheet.querySelector(composerSelector)) break;
        const items = leavesMatching(menuLabels.flat(), sheet);
        const distinct = menuLabels.filter(group => items.some(item => group.includes(clean(item.textContent))));
        if (!items.length) continue;
        for (let row = items[0].parentElement; row && row !== sheet; row = row.parentElement) {
          if (row.contains(heading)) break;
          if (distinct.length > 1 && items.every(item => row.contains(item))) return row;
        }
        return sheet;
      }
    }
    return null;
  }

  function createEntry(variant) {
    const entry = document.createElement('button');
    entry.type = 'button';
    entry.className = 'zeta-kitchen-entry ' + variant;
    entry.innerHTML = '<span aria-hidden="true">🍳</span><span>주방</span>';
    entry.addEventListener('click', event => {
      event.stopPropagation();
      openKitchen(entry);
    });
    return entry;
  }

  function addKitchenEntry() {
    updateScheduled = false;
    if (route !== location.pathname) {
      document.getElementById('zeta-kitchen-host')?.remove();
      route = location.pathname;
    }

    const menuEntry = document.querySelector('.zeta-kitchen-menu');
    const row = menuEntry?.getClientRects().length ? menuEntry.parentElement : findPluginRow();
    if (row && menuEntry?.parentElement !== row) {
      row.append(menuEntry || createEntry('zeta-kitchen-menu'));
    }

    const fallback = document.querySelector('.zeta-kitchen-shortcut');
    const composer = [...document.querySelectorAll(composerSelector)].find(editor => editor.getClientRects().length);
    if (!composer) {
      fallback?.remove();
      return;
    }
    const shortcut = fallback || createEntry('zeta-kitchen-shortcut');
    const container = composer.parentElement;
    if (shortcut.parentElement !== container) container.prepend(shortcut);
    if (shortcut.hidden !== Boolean(row)) shortcut.hidden = Boolean(row);
  }

  function tryDraft(text) {
    const selector = 'textarea, input[type="text"], [contenteditable="true"], [contenteditable="plaintext-only"]';
    const editors = [...document.querySelectorAll(selector)].filter(editor =>
      editor.getClientRects().length && !editor.disabled && !editor.readOnly);
    const editor = editors.find(item => item.matches(composerSelector)) || editors.find(item =>
      /내용\s*입력하기/.test([
        item.getAttribute('placeholder'), item.getAttribute('data-placeholder'),
        item.getAttribute('aria-label'), item.querySelector('[data-placeholder]')?.dataset.placeholder
      ].join(' '))) || (editors.length === 1 ? editors[0] : null);
    if (!editor) return false;
    editor.focus();
    if (editor.isContentEditable) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      return document.execCommand('insertText', false, (editor.innerText.trim() ? '\n' : '') + text);
    }
    const prototype = editor instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const separator = editor instanceof HTMLTextAreaElement ? '\n' : ' ';
    Object.getOwnPropertyDescriptor(prototype, 'value').set.call(
      editor, (editor.value.trim() ? editor.value + separator : '') + text);
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  }

  function openKitchen(entry) {
    if (document.getElementById('zeta-kitchen-host')) return;
    const host = document.createElement('div');
    host.id = 'zeta-kitchen-host';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483647';
    const root = host.attachShadow({ mode: 'open' });
    const stylesheet = new CSSStyleSheet();
    stylesheet.replaceSync(zetaKitchenTheme);
    root.adoptedStyleSheets = [stylesheet];
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', '주방');
    dialog.innerHTML = `
      <header><h1>주방</h1><button class="close" aria-label="주방 닫기" type="button">×</button></header>
      <div class="scene">
        <img alt="" draggable="false">
        <span class="steam" aria-hidden="true"></span>
        <button class="spot fridge" data-station="fridge" type="button">냉장고</button>
        <button class="spot board" data-station="board" type="button">도마</button>
        <button class="spot pot" data-station="pot" type="button">냄비</button>
        <button class="spot pan" data-station="pan" type="button">프라이팬</button>
      </div>
      <div class="work">
        <p class="tray"></p>
        <section class="actions" aria-label="조리 도구"></section>
      </div>`;
    root.append(dialog);
    dialog.querySelector('img').src = chrome.runtime.getURL('kitchen.webp');
    const actions = dialog.querySelector('.actions');
    const tray = dialog.querySelector('.tray');
    const picked = new Set();
    const chopped = new Set();
    let boardIngredient = '';
    let cutAnimation;
    const boardSpot = dialog.querySelector('.board');
    const boardArt = document.createElement('span');
    boardArt.className = 'board-art';
    boardArt.setAttribute('aria-hidden', 'true');
    boardSpot.prepend(boardArt);

    const cookware = {
      pot: { water: false, added: new Set() },
      pan: { added: new Set() }
    };
    let station = '';
    let busy = false;
    let dish;
    let timer;
    let draftText = '';
    let status = '';

    function close() {
      clearTimeout(timer);
      cutAnimation?.cancel();
      dialog.close();
      host.remove();
      if (entry.isConnected) entry.focus();
    }

    function label(tag, content, className) {
      const node = document.createElement(tag);
      node.textContent = content;
      if (className) node.className = className;
      actions.append(node);
      return node;
    }

    function button(title, handler, className = '') {
      const node = label('button', title, className);
      node.type = 'button';
      node.addEventListener('click', handler);
      return node;
    }

    function renderBoard() {
      if (!picked.has(boardIngredient)) boardIngredient = '';
      const cut = chopped.has(boardIngredient);
      const visualState = boardIngredient ? boardIngredient + (cut ? '-cut' : '-whole') : '';
      boardSpot.setAttribute('aria-label', boardIngredient && !cut && station === 'board'
        ? '도마 · ' + ingredients[boardIngredient].name + ' 썰기'
        : '도마');
      if (boardArt.dataset.visual === visualState) return;
      const wasWhole = boardArt.dataset.visual === boardIngredient + '-whole';
      boardArt.dataset.visual = visualState;
      boardArt.replaceChildren();
      if (!boardIngredient) return;

      for (let index = 0; index < (cut ? 5 : 1); index++) {
        const piece = document.createElement('span');
        piece.className = 'board-piece ' + boardIngredient;
        if (cut) piece.classList.add('sliced');
        if (boardIngredient !== 'kimchi') piece.textContent = ingredients[boardIngredient].icon;
        boardArt.append(piece);
      }
      if (wasWhole && cut && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cutAnimation?.cancel();
        cutAnimation = boardArt.animate(
          [{ transform: 'scale(.76)', opacity: .55 }, { transform: 'scale(1.16)' }, { transform: 'scale(1)', opacity: 1 }],
          { duration: 240, easing: 'ease-out' }
        );
      }
    }

    function sliceBoard() {
      if (!picked.has(boardIngredient) || chopped.has(boardIngredient)) return;
      chopped.add(boardIngredient);
      render();
    }

    function render() {
      const lastButton = root.activeElement;
      const restoreAction = lastButton && actions.contains(lastButton);
      const previousLabel = restoreAction ? lastButton.textContent : '';
      actions.replaceChildren();
      renderBoard();
      dialog.dataset.cooking = busy ? station : '';
      tray.textContent = picked.size
        ? '조리대 · ' + [...picked].map(id => ingredients[id].name + (chopped.has(id) ? ' (손질)' : '')).join(' · ')
        : '조리대가 비어 있어요';
      dialog.querySelectorAll('.spot').forEach(spot => {
        spot.disabled = busy || Boolean(dish);
        spot.setAttribute('aria-pressed', String(spot.dataset.station === station));
      });
      if (dish) {
        label('h2', dish.icon + ' ' + dish.name + ' 완성!');
        if (draftText) {
          const field = label('textarea', draftText);
          field.readOnly = true;
          field.setAttribute('aria-label', '채팅에 붙여넣을 문장');
          button('문장 복사', async () => {
            try {
              await navigator.clipboard.writeText(draftText);
              label('p', '복사했어요. 채팅창에 붙여넣어 주세요.');
            } catch {
              field.select();
            }
          }, 'primary');
        } else {
          button('차려주기', () => {
            const message = '*갓 만든 ' + dish.name + ' 한 그릇을 네 앞에 조심스레 내려놓는다.*';
            dialog.close();
            if (tryDraft(message)) {
              host.remove();
              return;
            }
            draftText = message;
            dialog.showModal();
            render();
          }, 'primary');
        }
      } else if (busy) {
        label('p', station === 'pot' ? '보글보글 끓이는 중…' : '지글지글 익히는 중…', 'cooking');
      } else if (station === 'fridge') {
        label('h2', '냉장고');
        for (const [id, item] of Object.entries(ingredients)) {
          const inPot = Object.values(cookware).some(vessel => vessel.added.has(id));
          const itemButton = button(item.icon + ' ' + item.name, () => {
            if (picked.has(id)) {
              picked.delete(id);
              chopped.delete(id);
            } else {
              picked.add(id);
            }
            render();
          });
          itemButton.disabled = inPot;
          itemButton.setAttribute('aria-pressed', String(picked.has(id)));
        }
      } else if (station === 'board') {
        label('h2', '도마');
        const onCounter = cuttable.filter(id => picked.has(id));
        if (onCounter.length > 1) {
          for (const id of onCounter) {
            const item = button(ingredients[id].icon + ' ' + ingredients[id].name, () => {
              boardIngredient = id;
              render();
            });
            item.setAttribute('aria-pressed', String(id === boardIngredient));
          }
        }
        if (boardIngredient && !chopped.has(boardIngredient)) {
          button(ingredients[boardIngredient].name + ' 썰기', sliceBoard, 'primary');
        } else if (boardIngredient) {
          label('p', ingredients[boardIngredient].name + ' 손질 완료').setAttribute('role', 'status');
        } else {
          label('p', '냉장고에서 손질할 재료를 골라 주세요.');
        }
      } else if (station) {
        const vessel = cookware[station];
        label('h2', station === 'pot' ? '냄비' : '프라이팬');
        if (station === 'pot' && !vessel.water) {
          button('💧 물 붓기', () => {
            vessel.water = true;
            render();
          });
        }
        const available = [...picked].filter(id => !cuttable.includes(id) || chopped.has(id));
        if (available.length) {
          const add = button('재료 넣기', () => {
            available.forEach(id => {
              picked.delete(id);
              vessel.added.add(id);
            });
            status = '';
            render();
          });
          add.title = available.map(id => ingredients[id].name).join(', ');
        }
        if (vessel.added.size || vessel.water) {
          label('p', [...(vessel.water ? ['물'] : []), ...[...vessel.added].map(id => ingredients[id].name)].join(' · '));
        }
        if (vessel.added.size) {
          button('불 켜기', () => {
            const recipe = findRecipe(station, vessel);
            if (station === 'pot' && !vessel.water) {
              status = '먼저 물을 부어 주세요.';
              render();
              return;
            }
            if (!recipe) {
              status = '재료를 더 넣거나 꺼내서 조합을 바꿔 보세요.';
              render();
              return;
            }
            busy = true;
            status = '';
            render();
            timer = setTimeout(() => {
              busy = false;
              dish = recipe;
              render();
              actions.querySelector('button')?.focus();
            }, 1250);
          }, 'primary');
          button('재료 꺼내기', () => {
            vessel.added.forEach(id => picked.add(id));
            vessel.added.clear();
            status = '';
            render();
          });
        }
        if (!vessel.added.size && !available.length) {
          label('p', picked.size ? '도마에서 재료를 손질해 주세요.' : '냉장고에서 재료를 꺼내 주세요.');
        }
        if (status) label('p', status).setAttribute('role', 'status');
      } else {
        label('p', '주방에서 사용할 물건을 눌러 보세요.');
      }
      if (restoreAction) {
        const buttons = [...actions.querySelectorAll('button:not(:disabled)')];
        (buttons.find(item => item.textContent === previousLabel) || buttons[0] ||
          dialog.querySelector('[data-station="' + station + '"]:not(:disabled)') ||
          dialog.querySelector('.close')).focus();
      }
    }

    dialog.querySelector('.close').addEventListener('click', close);
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      close();
    });
    for (const spot of dialog.querySelectorAll('.spot')) {
      spot.addEventListener('click', () => {
        if (station === 'board' && spot === boardSpot && boardIngredient && !chopped.has(boardIngredient)) {
          sliceBoard();
          return;
        }
        station = spot.dataset.station;
        if (station === 'board') {
          const ready = cuttable.filter(id => picked.has(id));
          if (!ready.includes(boardIngredient)) {
            boardIngredient = ready.find(id => !chopped.has(id)) || ready[0] || '';
          }
        }
        status = '';
        render();
        actions.querySelector('button')?.focus();
      });
    }
    document.body.append(host);
    dialog.showModal();
    render();
  }

  const observer = new MutationObserver(() => {
    if (updateScheduled) return;
    updateScheduled = true;
    requestAnimationFrame(addKitchenEntry);
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['hidden', 'aria-hidden', 'data-state']
  });
  addKitchenEntry();
})();
