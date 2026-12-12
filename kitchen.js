(() => {
  const ingredients = {
    kimchi: { name: '김치', icon: '🥬' },
    tofu: { name: '두부', icon: '⬜' },
    pork: { name: '돼지고기', icon: '🥩' },
    rice: { name: '밥', icon: '🍚' },
    egg: { name: '달걀', icon: '🥚' },
    scallion: { name: '대파', icon: '🌱' },
    zucchini: { name: '애호박', icon: '🥒' },
    onion: { name: '양파', icon: '🧅' },
    potato: { name: '감자', icon: '🥔' },
    carrot: { name: '당근', icon: '🥕' },
    garlic: { name: '마늘', icon: '🧄' },
    doenjang: { name: '된장', icon: '🥣' },
    ramen: { name: '라면과 수프', icon: '🍜' },
    curry: { name: '카레 가루', icon: '🥄' },
    pasta: { name: '파스타 면', icon: '🍝' },
    tomato: { name: '토마토소스', icon: '🍅' },
    mushroom: { name: '버섯', icon: '🍄' },
    cream: { name: '크림소스', icon: '🥛' },
    batter: { name: '팬케이크 반죽', icon: '🥣' },
    sausage: { name: '소세지', icon: '🌭' },
    bread: { name: '식빵', icon: '🍞' },
    butter: { name: '버터', icon: '🧈' },
    jam: { name: '딸기잼', icon: '🍓' }
  };
  const recipes = [
    {
      name: '김치찌개', icon: '🍲', vessel: 'pot', filling: 'stew', tableRole: 'shared',
      story: '도마 위에 김치와 두부, 돼지고기를 올려 먹기 좋은 크기로 썬다. 냄비에 물과 손질한 재료를 넣고, 김치 국물이 배어 나오도록 보글보글 끓인다',
      prep: ['kimchi', 'tofu', 'pork'], ready: [],
      loading: '냄비에 물과 재료를 넣는 중…', cooking: '보글보글 끓이는 중…'
    },
    {
      name: '김치볶음밥', icon: '🍛', vessel: 'pan', filling: 'fried-rice',
      story: '김치와 대파를 잘게 썬다. 달군 프라이팬에 밥과 함께 넣고, 밥알에 김치 양념이 골고루 배도록 주걱으로 풀어가며 볶는다',
      prep: ['kimchi', 'scallion'], ready: ['rice'],
      loading: '팬에 김치와 밥을 넣는 중…', cooking: '지글지글 볶는 중…'
    },
    {
      name: '계란말이', icon: '🍳', vessel: 'pan', filling: 'omelet', tableRole: 'side',
      story: '대파를 잘게 썰고 달걀을 깨서 섞는다. 프라이팬에 달걀물을 얇게 펴 붓고 가장자리가 익으면 끝부터 돌돌 말아 올린다',
      prep: ['scallion', 'egg'], ready: [],
      loading: '대파를 섞은 계란물을 붓는 중…', cooking: '계란을 익혀 돌돌 마는 중…'
    },
    {
      name: '계란후라이', icon: '🍳', vessel: 'pan', filling: 'fried-egg', tableRole: 'side',
      story: '달걀을 깨뜨려 달군 팬에 조심스레 올린다. 노른자가 터지지 않게 그대로 두고, 투명했던 흰자가 하얗게 익을 때까지 기다린다',
      prep: ['egg'], ready: [],
      loading: '프라이팬에 달걀을 올리는 중…', cooking: '노른자는 그대로, 흰자를 익히는 중…'
    },
    {
      name: '오므라이스', icon: '🍳', vessel: 'pan', filling: 'omurice',
      story: '양파를 잘게 썰고 달걀을 깨어 둔다. 팬에 양파와 밥을 볶은 다음, 얇고 부드럽게 익힌 달걀로 볶음밥을 감싼다',
      prep: ['onion', 'egg'], ready: ['rice'], decoration: 'ketchup',
      loading: '팬에 양파와 밥을 넣어 볶는 중…', cooking: '볶음밥을 부드러운 달걀로 감싸는 중…'
    },
    {
      name: '된장찌개', icon: '🥘', vessel: 'pot', filling: 'doenjang', tableRole: 'shared',
      story: '애호박과 두부를 한입 크기로 자르고 대파를 송송 썬다. 냄비에 육수를 붓고 된장을 풀어, 썰어 둔 재료와 함께 구수한 향이 날 때까지 끓인다',
      prep: ['zucchini', 'tofu', 'scallion'], ready: ['doenjang'],
      loading: '육수에 된장과 재료를 넣는 중…', cooking: '된장찌개를 끓이는 중…'
    },
    {
      name: '라면', icon: '🍜', vessel: 'pot', filling: 'ramen',
      story: '대파를 송송 썰어 둔다. 냄비의 물이 끓으면 면과 수프를 넣고 젓가락으로 면을 풀어 준다. 면이 부드럽게 풀리면 대파를 넣는다',
      prep: ['scallion'], ready: ['ramen'],
      loading: '끓는 물에 면과 수프를 넣는 중…', cooking: '면이 풀어지며 보글보글…'
    },
    {
      name: '카레', icon: '🍛', vessel: 'pot', filling: 'curry',
      story: '감자와 당근, 양파를 썬다. 냄비에 채소와 카레 가루를 넣고 감자가 부드러워질 때까지 끓여 소스를 걸쭉하게 만든다',
      prep: ['potato', 'carrot', 'onion'], ready: ['curry'],
      loading: '냄비에 채소와 카레 가루를 넣는 중…', cooking: '카레를 걸쭉하게 끓이는 중…'
    },
    {
      name: '토마토 파스타', icon: '🍝', vessel: 'pan', filling: 'pasta', boilFirst: true,
      story: '마늘과 양파를 다진 뒤 냄비에서 파스타 면을 삶아 물기를 뺀다. 삶은 면을 프라이팬으로 옮겨 다진 재료와 토마토소스를 넣고 면에 소스가 고루 묻도록 버무린다',
      prep: ['garlic', 'onion'], ready: ['pasta', 'tomato'],
      loading: '삶은 면을 프라이팬으로 옮기고 토마토소스를 넣는 중…', cooking: '면과 소스를 버무리는 중…'
    },
    {
      name: '크림 파스타', icon: '🍝', vessel: 'pan', filling: 'cream-pasta', boilFirst: true,
      story: '버섯과 양파를 썰고 냄비에서 파스타 면을 삶는다. 물기를 뺀 면을 프라이팬에 옮겨 버섯, 양파, 크림소스와 함께 버무린다. 크림소스가 면에 부드럽게 감기도록 살짝 졸인다',
      prep: ['mushroom', 'onion'], ready: ['pasta', 'cream'],
      loading: '삶은 면에 버섯과 크림소스를 넣는 중…', cooking: '크림소스를 걸쭉하게 졸이는 중…'
    },
    {
      name: '팬케이크', icon: '🥞', vessel: 'pan', filling: 'pancake', category: 'snack',
      story: '달군 프라이팬에 반죽을 동그랗게 붓는다. 반죽 표면에 작은 기포가 올라오면 한 번 뒤집고, 반대쪽도 노릇해질 때까지 굽는다',
      prep: [], ready: ['batter'],
      loading: '팬에 반죽을 붓는 중…', cooking: '반죽 위로 기포가 올라오는 중…',
      finish: '뒤집기', finishing: '뒤집어서 노릇하게 굽는 중…'
    },
    {
      name: '소세지구이', icon: '🌭', vessel: 'pan', filling: 'sausage', tableRole: 'side',
      story: '소세지에 칼집을 낸 뒤 달군 팬 위에 올린다. 칼집이 벌어지고 겉면이 고르게 익도록 굴려가며 굽는다',
      prep: ['sausage'], ready: [],
      loading: '팬에 칼집 낸 소세지를 올리는 중…', cooking: '소세지를 굴려가며 굽는 중…'
    },
    {
      name: '프렌치토스트', icon: '🍞', vessel: 'pan', filling: 'french-toast', category: 'snack',
      story: '달걀을 깨서 풀고 식빵을 계란물에 적신다. 팬에서 한쪽이 노릇해지면 뒤집어 반대쪽도 익힌다',
      prep: ['egg'], ready: ['bread'],
      loading: '계란물에 적신 식빵을 팬에 올리는 중…', cooking: '식빵의 첫 면을 굽는 중…',
      finish: '뒤집기', finishing: '반대쪽도 노릇하게 굽는 중…'
    },
    {
      name: '버터 토스트', icon: '🧈', vessel: 'toaster', filling: 'butter-toast', category: 'snack',
      story: '식빵을 토스트기에 넣어 바삭하게 굽는다. 빵이 튀어 올라오면 냉장고에서 꺼낸 버터를 올리고, 남은 열에 녹는 버터를 빵 위에 펴 바른다',
      prep: [], ready: ['bread'], fridgeItem: 'butter', decoration: 'butter',
      loading: '토스트기에 식빵을 넣는 중…', cooking: '식빵을 바삭하게 굽는 중…',
      finish: '버터 바르기', finishing: '따뜻한 토스트 위에 버터를 녹이는 중…'
    },
    {
      name: '잼 토스트', icon: '🍓', vessel: 'toaster', filling: 'jam-toast', category: 'snack',
      story: '식빵을 토스트기에 넣어 노릇하게 굽는다. 바삭해진 빵 위에 냉장고에서 꺼낸 딸기잼을 올려 골고루 펴 바른다',
      prep: [], ready: ['bread'], fridgeItem: 'jam', decoration: 'jam',
      loading: '토스트기에 식빵을 넣는 중…', cooking: '식빵을 바삭하게 굽는 중…',
      finish: '잼 바르기', finishing: '토스트에 딸기잼을 펴 바르는 중…'
    }
  ];

  const kitchenThemes = {
    warm: { label: '따뜻한 주방', image: 'kitchen.webp' },
    modern: { label: '모던 주방', image: 'kitchen-modern.webp' }
  };
  const themePreference = 'zetaKitchenTheme';

  const pluginAction = 'button, [role="button"], [role="menuitem"], a[href]';
  const menuHeadings = ['플러그인', 'plugin', 'plugins'];
  const composerSelector = 'textarea[name="message"], textarea[placeholder="내용 입력하기"], textarea[aria-label="Enter text"]';
  if (location.hostname === 'frame.pingpong.ai' && window === window.top) return;
  const clean = value => value.replace(/[\s-]+/g, '').toLowerCase();
  let route = location.href;
  let updateScheduled = false;
  let pluginAvailability = 'unknown';

  function findPluginRow() {
    const headings = document.querySelectorAll('span, p, div, h1, h2, h3, h4, [role="heading"]');
    for (const heading of headings) {
      const title = clean(heading.textContent);
      if (!menuHeadings.includes(title) || !heading.getClientRects().length ||
          [...heading.children].some(child => clean(child.textContent) === title)) continue;

      let emptySheet;
      for (let branch = heading; branch.parentElement && branch.parentElement !== document.body; branch = branch.parentElement) {
        const sheet = branch.parentElement;
        if (sheet.querySelector(composerSelector)) break;
        if (sheet.matches('dialog, [role="dialog"], [aria-modal="true"]')) emptySheet = sheet;
        for (let sibling = branch.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
          for (const row of [sibling, ...sibling.querySelectorAll('div, ul, section, [role="grid"], [role="menu"]')]) {
            if (!row.getClientRects().length || row.matches(pluginAction)) continue;
            const display = getComputedStyle(row).display;
            const isGrid = row.matches('[role="grid"], [role="menu"]') || display === 'grid' || display === 'inline-grid';
            const isButtonGroup = row.children.length > 0 && [...row.children].every(child =>
              child.matches(pluginAction) || child.querySelector(pluginAction));
            if (isGrid || (isButtonGroup && (display === 'flex' || display === 'inline-flex' || row.matches('ul')))) {
              const hasPlugins = [...row.querySelectorAll(pluginAction)].some(control =>
                !control.classList.contains('zeta-kitchen-entry') && control.getClientRects().length);
              return { row, sheet, hasPlugins };
            }
          }
        }
        if (emptySheet) break;
      }
      if (emptySheet) return { row: emptySheet, sheet: emptySheet, hasPlugins: false };
    }
    return null;
  }

  function dismissPluginMenu(sheet) {
    if (!sheet.isConnected || !sheet.getClientRects().length) return;
    const dialog = sheet.closest('dialog[open], [role="dialog"], [aria-modal="true"]');
    const panel = dialog || sheet;
    const closeButton = [...panel.querySelectorAll('button[aria-label], button[title]')].find(button =>
      /^(닫기|플러그인 닫기|close|close plugins?)$/i.test(
        (button.getAttribute('aria-label') || button.title || '').trim()));
    if (closeButton) {
      closeButton.click();
      return;
    }
    if (dialog instanceof HTMLDialogElement) {
      dialog.requestClose();
      return;
    }

    const bounds = sheet.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const points = [[8, height / 2], [width - 8, height / 2], [width / 2, 8], [width / 2, height - 8]];
    for (const [x, y] of points) {
      if (x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom) continue;
      const target = document.elementFromPoint(x, y);
      if (!target || target.closest('button, a, input, textarea, [role="button"]')) continue;
      let overlay = panel;
      while (overlay.parentElement && overlay.parentElement !== document.body &&
             !overlay.parentElement.querySelector(composerSelector) && !overlay.contains(target)) {
        overlay = overlay.parentElement;
      }
      if (!overlay.contains(target) && !target.matches('[data-overlay], [class*="backdrop"], [class*="overlay"]')) continue;
      if (target === document.body || target === document.documentElement || sheet.contains(target)) continue;
      const init = { bubbles: true, cancelable: true, clientX: x, clientY: y };
      target.dispatchEvent(new PointerEvent('pointerdown', { ...init, pointerType: 'mouse', isPrimary: true }));
      if (sheet.isConnected && sheet.getClientRects().length) target.dispatchEvent(new MouseEvent('mousedown', init));
      if (sheet.isConnected && sheet.getClientRects().length) target.dispatchEvent(new MouseEvent('click', init));
      break;
    }

    if (sheet.isConnected && sheet.getClientRects().length) {
      sheet.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true }));
    }
  }

  function hasPluginTrigger(composer) {
    let controls = composer.parentElement;
    for (let depth = 0; depth < 4 && controls.parentElement && controls.parentElement !== document.body; depth++) {
      controls = controls.parentElement;
    }
    const editor = composer.getBoundingClientRect();
    const candidates = controls.querySelectorAll('button, [role="button"], [data-testid], [title], svg');
    return [...candidates].some(node => {
      if (node.closest('.zeta-kitchen-entry') || node.contains(composer) || !node.getClientRects().length) return false;
      const bounds = node.getBoundingClientRect();
      const onComposerRow = bounds.top < editor.bottom + 4 && bounds.bottom > editor.top - 4;
      if (!onComposerRow || bounds.left > editor.left + 4) return false;

      const label = ['aria-label', 'title', 'data-testid', 'data-icon']
        .map(attribute => node.getAttribute(attribute) || '').join(' ');
      const text = (node.closest('button, [role="button"]') || node).textContent.trim();
      if (/플러그인|plugin|(?:^|[-_ ])(?:plus|add)(?:$|[-_ ])/i.test(label) || /^[+＋]$/.test(text)) return true;

      // Zeta can render an icon-only trigger in a wrapper next to the composer.
      return !text && (node.matches('svg') || node.querySelector('svg')) &&
        bounds.right <= editor.left + 4 && bounds.width > 0 && bounds.width <= 64;
    });
  }

  function createEntry() {
    const entry = document.createElement('button');
    entry.type = 'button';
    entry.className = 'zeta-kitchen-entry';
    entry.innerHTML = '<span aria-hidden="true">🍳</span><span>주방</span>';
    entry.addEventListener('click', event => {
      event.stopPropagation();
      const menu = entry.classList.contains('zeta-kitchen-menu') ? findPluginRow() : null;
      if (menu) dismissPluginMenu(menu.sheet);
      openKitchen(menu?.sheet);
    });
    return entry;
  }

  function addKitchenEntry() {
    updateScheduled = false;
    if (route !== location.href) {
      document.getElementById('zeta-kitchen-host')?.remove();
      route = location.href;
      pluginAvailability = 'unknown';
    }

    const entry = document.querySelector('.zeta-kitchen-entry');
    const menu = findPluginRow();
    if (menu?.hasPlugins) pluginAvailability = 'available';
    else if (menu && pluginAvailability === 'unknown') pluginAvailability = 'empty';
    const composer = [...document.querySelectorAll(composerSelector)].find(editor => editor.getClientRects().length);
    const menuRow = menu?.hasPlugins ? menu.row : null;
    const showShortcut = composer && !menuRow && (pluginAvailability === 'empty' ||
      (pluginAvailability === 'unknown' && !hasPluginTrigger(composer)));
    const target = menuRow || (showShortcut ? composer.parentElement : null);
    if (!target) {
      entry?.remove();
      return;
    }
    const kitchenButton = entry || createEntry();
    kitchenButton.classList.toggle('zeta-kitchen-menu', Boolean(menuRow));
    kitchenButton.classList.toggle('zeta-kitchen-shortcut', Boolean(showShortcut));
    if (kitchenButton.parentElement !== target) {
      if (menuRow) target.append(kitchenButton);
      else target.prepend(kitchenButton);
    }
  }

  function buildServingDraft(dishes, ketchupDrawn) {
    return dishes.map((dish, index) => {
      const prefix = index === 0 ? '' : index === dishes.length - 1 ? '마지막으로 ' : '이어서 ';
      const garnish = dish.decoration === 'ketchup' && ketchupDrawn
        ? '. 달걀 위에는 케첩으로 그림을 그린다' : '';
      const plate = dish.vessel === 'pot' ? '그릇을' : '접시를';
      return '*' + prefix + dish.story + garnish + '. 완성한 ' + dish.name +
        ' 한 ' + plate + ' 식탁에 올린다.*';
    }).join('\n\n');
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

  function openKitchen(pluginSheet) {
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
      <header>
        <h1>주방</h1>
        <div class="header-actions">
          <details class="settings">
            <summary aria-label="주방 설정" title="주방 설정">⚙</summary>
            <fieldset class="theme-options">
              <legend>주방 이미지 바꾸기</legend>
            </fieldset>
          </details>
          <button class="close" aria-label="주방 닫기" type="button">×</button>
        </div>
      </header>
      <div class="scene">
        <img alt="" draggable="false">
        <button class="spot fridge" type="button"><span class="fridge-item" aria-hidden="true"></span><span>냉장고</span></button>
        <button class="spot board" type="button"><span class="board-art" aria-hidden="true"></span>도마</button>
        <button class="spot burner left-burner" type="button">왼쪽 화구</button>
        <button class="spot burner right-burner" type="button">오른쪽 화구</button>
        <button class="spot toaster" type="button" aria-label="토스트기">
          <span class="toast-slice" aria-hidden="true"></span>
          <span class="toaster-body" aria-hidden="true"></span>
        </button>
        <div class="vessel" aria-hidden="true">
          <span class="grip"></span><span class="food"></span><span class="steam"></span>
        </div>
        <span class="pour" aria-hidden="true"></span>
        <section class="decoration-view" aria-label="요리 꾸미기">
          <strong class="decoration-title"></strong>
          <div class="decoration-plate">
            <div class="decoration-food">
              <canvas class="decoration-canvas" width="480" height="300" aria-hidden="true"></canvas>
            </div>
          </div>
        </section>
        <div class="chop-view">
          <div class="chop-heading" aria-hidden="true">
            <strong class="chop-ingredient"></strong>
            <span class="chop-steps"></span>
          </div>
          <button class="chop-board" type="button">
            <span class="chop-pieces" aria-hidden="true"></span>
            <span class="chop-tool-slot" aria-hidden="true"></span>
          </button>
        </div>
      </div>
      <div class="work">
        <section class="dining-table" aria-label="식탁" hidden>
          <h2>식탁</h2>
          <div class="table-top">
            <div class="shared-setting">
              <ul class="dishes side-dishes side-left" aria-label="왼쪽 반찬"></ul>
              <ul class="dishes shared-dishes" aria-label="가운데 찌개"></ul>
              <ul class="dishes side-dishes side-right" aria-label="오른쪽 반찬"></ul>
            </div>
            <ul class="dishes individual-dishes" aria-label="개인 접시"></ul>
          </div>
        </section>
        <section class="actions" aria-label="조리 도구" aria-live="polite"></section>
      </div>`;
    root.append(dialog);
    const background = dialog.querySelector('.scene img');
    const settings = dialog.querySelector('.settings');
    const options = dialog.querySelector('.theme-options');
    let changedTheme = false;

    function applyTheme(id) {
      const theme = Object.hasOwn(kitchenThemes, id) ? id : 'warm';
      dialog.dataset.theme = theme;
      background.src = chrome.runtime.getURL(kitchenThemes[theme].image);
      options.querySelector('input[value="' + theme + '"]').checked = true;
    }

    for (const [id, theme] of Object.entries(kitchenThemes)) {
      const option = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'kitchen-theme';
      radio.value = id;
      option.append(radio, theme.label);
      options.append(option);
    }
    applyTheme('warm');
    chrome.storage.local.get(themePreference).then(saved => {
      if (!changedTheme && host.isConnected) applyTheme(saved[themePreference]);
    }).catch(() => {});
    options.addEventListener('change', event => {
      changedTheme = true;
      const id = event.target.value;
      applyTheme(id);
      chrome.storage.local.set({ [themePreference]: id }).catch(() => {});
    });
    const actions = dialog.querySelector('.actions');
    const table = dialog.querySelector('.dining-table');
    const sharedDishes = dialog.querySelector('.shared-dishes');
    const individualDishes = dialog.querySelector('.individual-dishes');
    const leftSides = dialog.querySelector('.side-left');
    const rightSides = dialog.querySelector('.side-right');
    const board = dialog.querySelector('.board');
    const boardArt = dialog.querySelector('.board-art');
    const decorationTitle = dialog.querySelector('.decoration-title');
    const decorationCanvas = dialog.querySelector('.decoration-canvas');
    const paint = decorationCanvas.getContext('2d');
    const chopBoard = dialog.querySelector('.chop-board');
    const chopIngredient = dialog.querySelector('.chop-ingredient');
    const chopSteps = dialog.querySelector('.chop-steps');
    const chopPieces = dialog.querySelector('.chop-pieces');
    const chopToolSlot = dialog.querySelector('.chop-tool-slot');
    const leftBurner = dialog.querySelector('.left-burner');
    const rightBurner = dialog.querySelector('.right-burner');
    const toaster = dialog.querySelector('.toaster');
    const fridge = dialog.querySelector('.fridge');
    const fridgeItem = dialog.querySelector('.fridge-item');
    const pour = dialog.querySelector('.pour');
    const completed = [];
    let ketchupDrawn = false;
    let recipe;
    let prepared = 0;
    let cuts = 0;
    let pastaBoiled = false;
    let phase = 'menu';
    let timer;
    let draftText = '';
    let decorationPointer;
    let decorationPoint;
    let hasDecoration = false;
    let decorationDone;

    function close() {
      clearTimeout(timer);
      dialog.close();
      host.remove();
      if (pluginSheet) dismissPluginMenu(pluginSheet);
      document.querySelector(composerSelector)?.focus();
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

    function ingredientPiece(id, cut) {
      const piece = document.createElement('span');
      piece.className = 'board-piece ' + id;
      if (cut) piece.classList.add('sliced');
      if (id !== 'kimchi') piece.textContent = cut && id === 'egg' ? '🥣' : ingredients[id].icon;
      return piece;
    }

    function cutsRequired(id) {
      return ['egg', 'scallion', 'garlic', 'sausage'].includes(id) ? 2 : 3;
    }

    function renderChopping(id, action) {
      const limit = cutsRequired(id);
      chopIngredient.textContent = ingredients[id].name;
      chopSteps.textContent = (prepared + 1) + ' / ' + recipe.prep.length + '번째 재료 · ' + cuts + ' / ' + limit;
      chopBoard.setAttribute('aria-label', ingredients[id].name + ' ' + action + ', ' + cuts + '/' + limit);
      chopPieces.replaceChildren();
      if (cuts < limit) {
        const whole = ingredientPiece(id, false);
        whole.classList.add('whole');
        whole.style.setProperty('--remaining', 1 - cuts * 0.19);
        chopPieces.append(whole);
      }
      const sliceCount = id === 'egg' || id === 'sausage' ? Number(cuts === limit) : cuts;
      for (let index = 0; index < sliceCount; index++) chopPieces.append(ingredientPiece(id, true));

      const tool = document.createElement('span');
      tool.className = id === 'egg' ? 'chop-tool egg-tap' : 'chop-tool knife';
      if (cuts) tool.classList.add('strike');
      chopToolSlot.replaceChildren(tool);
    }

    function renderBoard() {
      boardArt.replaceChildren();
      if (!recipe) return;
      const boardVisible = ['prep', 'ready', 'place', 'drain', 'pan-ready'].includes(phase);
      const boilingPasta = recipe.boilFirst && !pastaBoiled && ['load', 'cook'].includes(phase);
      if (!boardVisible && !boilingPasta) return;
      const boardItems = [...recipe.prep, ...recipe.ready].filter(id =>
        id !== 'pasta' || (!boilingPasta && !pastaBoiled && phase !== 'drain'));
      for (const [index, id] of boardItems.entries()) {
        const preparedItem = index < prepared;
        const pile = document.createElement('span');
        pile.className = 'ingredient-pile';
        if (phase === 'prep' && index === prepared) pile.classList.add('next');
        const pieces = preparedItem && id !== 'egg' && id !== 'sausage' ? 3 : 1;
        for (let pieceIndex = 0; pieceIndex < pieces; pieceIndex++) {
          pile.append(ingredientPiece(id, preparedItem));
        }
        boardArt.append(pile);
      }
    }

    function startRecipe(selected) {
      if (phase !== 'menu' || completed.includes(selected)) return;
      recipe = selected;
      prepared = 0;
      cuts = 0;
      clearDecoration();
      pastaBoiled = false;
      phase = recipe.prep.length ? 'prep' : 'ready';
      render();
      if (phase === 'prep') board.focus();
      else activeAppliance().focus();
    }

    function clearDecoration() {
      hasDecoration = false;
      decorationPointer = undefined;
      paint.clearRect(0, 0, decorationCanvas.width, decorationCanvas.height);
    }

    function paintStroke(from, to) {
      const topping = recipe.decoration;
      paint.strokeStyle = { ketchup: '#c92316', jam: '#a62253bb', butter: '#fff09acc' }[topping];
      paint.fillStyle = paint.strokeStyle;
      paint.lineWidth = topping === 'ketchup' ? 13 : 56;
      paint.lineCap = 'round';
      paint.lineJoin = 'round';
      paint.beginPath();
      if (from.x === to.x && from.y === to.y) {
        paint.arc(to.x, to.y, paint.lineWidth / 2, 0, Math.PI * 2);
        paint.fill();
      } else {
        paint.moveTo(from.x, from.y);
        paint.lineTo(to.x, to.y);
        paint.stroke();
      }
      if (hasDecoration) return;
      hasDecoration = true;
      decorationDone.disabled = false;
      if (topping === 'ketchup') decorationDone.textContent = '다 그렸어요';
    }

    function canvasPoint(event) {
      const bounds = decorationCanvas.getBoundingClientRect();
      return {
        x: (event.clientX - bounds.left) * decorationCanvas.width / bounds.width,
        y: (event.clientY - bounds.top) * decorationCanvas.height / bounds.height
      };
    }

    function renderDecoration() {
      const ketchup = recipe.decoration === 'ketchup';
      decorationTitle.textContent = ketchup ? '오므라이스에 케첩으로 그리기' : recipe.finish;
      label('p', ketchup ? '달걀 위를 드래그해서 케첩으로 그림을 그려 보세요.'
        : '빵 위를 드래그해서 골고루 펴 발라 주세요.');
      decorationDone = button(ketchup ? '건너뛰기' : '다 발랐어요', () => {
        if (phase !== 'decorate' || (!ketchup && !hasDecoration)) return;
        phase = 'done';
        plateDish(recipe);
        render();
        actions.querySelector('button')?.focus();
      }, 'primary');
      decorationDone.disabled = !ketchup && !hasDecoration;
      if (!ketchup) {
        button('한 번 바르기', () => paintStroke({ x: 134, y: 125 }, { x: 342, y: 174 }));
      }
      button('다시 하기', () => {
        clearDecoration();
        decorationDone.disabled = !ketchup;
        if (ketchup) decorationDone.textContent = '건너뛰기';
      });
    }

    function plateDish(dish) {
      completed.push(dish);
      if (dish.decoration === 'ketchup') ketchupDrawn = hasDecoration;
      const item = document.createElement('li');
      const plate = document.createElement('span');
      plate.className = 'dish-plate';
      plate.classList.toggle('bowl', dish.tableRole === 'shared' || dish.filling === 'ramen');
      plate.dataset.filling = dish.filling;
      plate.setAttribute('aria-hidden', 'true');
      const illustratedDishes = ['fried-egg', 'omelet', 'cream-pasta'];
      if (dish.decoration) {
        const platedFood = document.createElement('span');
        platedFood.className = 'plated-decoration';
        if (hasDecoration) {
          const drawing = document.createElement('canvas');
          drawing.width = decorationCanvas.width;
          drawing.height = decorationCanvas.height;
          drawing.getContext('2d').drawImage(decorationCanvas, 0, 0);
          platedFood.append(drawing);
        }
        plate.append(platedFood);
      } else if (!illustratedDishes.includes(dish.filling)) {
        plate.textContent = dish.icon;
      }
      const name = document.createElement('span');
      name.textContent = dish.name;
      item.append(plate, name);
      table.hidden = false;
      if (dish.tableRole === 'shared') sharedDishes.append(item);
      else if (dish.tableRole === 'side') {
        const side = leftSides.children.length <= rightSides.children.length ? leftSides : rightSides;
        side.append(item);
      } else individualDishes.append(item);
    }

    function schedule(next, delay) {
      timer = setTimeout(() => {
        if (!host.isConnected) return;
        phase = next;
        if (phase === 'pan-ready') pastaBoiled = true;
        if (phase === 'done') plateDish(recipe);
        render();
        if (phase === 'done' || phase === 'finish') actions.querySelector('button')?.focus();
        if (phase === 'pan-ready') rightBurner.focus();
        if (phase === 'fridge') fridge.focus();
        if (phase === 'decorate') actions.querySelector('button:not(:disabled)')?.focus();
        if (phase === 'load') schedule('cook', 650);
        if (phase === 'cook') {
          const afterCooking = recipe.fridgeItem ? 'fridge' : recipe.decoration ? 'decorate'
            : recipe.finish ? 'finish' : 'done';
          schedule(recipe.boilFirst && !pastaBoiled ? 'drain' : afterCooking, 1450);
        }
        if (phase === 'drain') schedule('pan-ready', 600);
      }, delay);
    }

    function renderResult() {
      label('h2', recipe.icon + ' ' + recipe.name + ' 완성!');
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
        return;
      }
      button('차려주기', () => {
        const message = buildServingDraft(completed, ketchupDrawn);
        dialog.close();
        if (pluginSheet) dismissPluginMenu(pluginSheet);
        if (tryDraft(message)) {
          host.remove();
          return;
        }
        draftText = message;
        dialog.showModal();
        render();
        actions.querySelector('button')?.focus();
      }, 'primary');
      if (completed.length < recipes.length) {
        button('요리 추가', () => {
          phase = 'menu';
          render();
          actions.querySelector('select')?.focus();
        });
      }
    }

    function renderRecipeMenu() {
      const groups = [
        { id: 'main', name: '메인 요리' },
        { id: 'side', name: '반찬' },
        { id: 'snack', name: '디저트·간식' }
      ];
      const select = label('select', '', 'recipe-select');
      select.setAttribute('aria-label', '만들 요리 선택');
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = '요리를 선택해 주세요';
      placeholder.disabled = true;
      placeholder.selected = true;
      select.append(placeholder);
      for (const { id, name } of groups) {
        const group = document.createElement('optgroup');
        group.label = name;
        for (const choice of recipes) {
          const category = choice.category || (choice.tableRole === 'side' ? 'side' : 'main');
          if (category !== id) continue;
          const option = document.createElement('option');
          option.value = choice.filling;
          option.disabled = completed.includes(choice);
          option.textContent = choice.icon + ' ' + choice.name + (option.disabled ? ' · 완료' : '');
          group.append(option);
        }
        select.append(group);
      }
      const make = button('만들기', () => {
        const selected = recipes.find(choice => choice.filling === select.value);
        if (selected) startRecipe(selected);
      }, 'primary');
      make.disabled = true;
      select.addEventListener('change', () => {
        make.disabled = !select.value;
      });
      if (completed.length) {
        button('돌아가기', () => {
          phase = 'done';
          render();
          actions.querySelector('button')?.focus();
        }, 'recipe-back');
      }
    }

    function render() {
      const boilingPasta = recipe?.boilFirst && (!pastaBoiled || phase === 'pan-ready');
      const vessel = boilingPasta ? 'pot' : recipe?.vessel;
      dialog.dataset.phase = phase;
      dialog.dataset.vessel = vessel || '';
      dialog.dataset.filling = boilingPasta ? 'pasta-water' : recipe?.filling || '';
      dialog.dataset.decoration = recipe?.decoration || '';
      board.disabled = phase !== 'prep';
      const spread = ingredients[recipe?.fridgeItem];
      fridge.disabled = phase !== 'fridge';
      fridge.setAttribute('aria-label', fridge.disabled ? '냉장고' : '냉장고에서 ' + spread.name + ' 꺼내기');
      fridgeItem.textContent = spread?.icon || '';
      const appliance = phase === 'ready' || phase === 'pan-ready' ? activeAppliance() : null;
      for (const spot of [leftBurner, rightBurner, toaster]) spot.disabled = spot !== appliance;
      const next = recipe?.prep[prepared];
      const action = { egg: '깨기', sausage: '칼집 내기' }[next] || '썰기';
      board.setAttribute('aria-label', next ? '도마 · ' + ingredients[next].name + ' ' + action : '도마');
      renderBoard();
      actions.replaceChildren();
      if (phase === 'menu') {
        renderRecipeMenu();
      } else if (phase === 'prep') {
        label('p', '도마를 눌러 재료 손질하기');
      } else if (phase === 'chopping') {
        renderChopping(next, action);
        label('p', cuts === cutsRequired(next) ? '손질 완료' : '재료를 눌러 ' + action)
          .setAttribute('aria-hidden', 'true');
      } else if (phase === 'ready') {
        const prompt = boilingPasta ? '왼쪽 화구를 눌러 면을 삶아 주세요.'
          : recipe.vessel === 'toaster' ? '토스트기를 눌러 주세요.'
          : activeAppliance().textContent + '를 눌러 주세요.';
        label('p', prompt);
      } else if (phase === 'drain') {
        label('p', '삶은 면의 물기를 빼는 중…');
      } else if (phase === 'pan-ready') {
        label('p', '오른쪽 화구를 눌러 면과 소스를 버무려 주세요.');
      } else if (phase === 'place') {
        label('p', vessel === 'pot' ? '냄비를 올리는 중…' : '프라이팬을 올리는 중…');
      } else if (phase === 'load') {
        label('p', boilingPasta ? '냄비에 물과 파스타 면을 넣는 중…' : recipe.loading);
      } else if (phase === 'cook') {
        label('p', boilingPasta ? '면을 삶는 중…' : recipe.cooking);
      } else if (phase === 'fridge') {
        label('p', '냉장고를 눌러 ' + spread.name + ' 꺼내기');
      } else if (phase === 'finish') {
        if (spread) label('p', spread.name + ' 꺼내기 완료');
        button(recipe.finish, () => {
          phase = recipe.decoration ? 'decorate' : 'finishing';
          render();
          if (phase === 'decorate') actions.querySelector('button:not(:disabled)')?.focus();
          else schedule('done', 720);
        }, 'primary');
      } else if (phase === 'decorate') {
        renderDecoration();
      } else if (phase === 'finishing') {
        label('p', recipe.finishing);
      } else {
        renderResult();
      }
    }

    dialog.querySelector('.close').addEventListener('click', close);
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      if (settings.open) {
        settings.open = false;
        settings.querySelector('summary').focus();
        return;
      }
      close();
    });
    board.addEventListener('click', () => {
      if (phase !== 'prep') return;
      phase = 'chopping';
      render();
      chopBoard.focus();
    });
    chopBoard.addEventListener('click', () => {
      if (phase !== 'chopping') return;
      const required = cutsRequired(recipe.prep[prepared]);
      if (cuts >= required) return;
      cuts++;
      render();
      if (cuts < required) return;

      timer = setTimeout(() => {
        if (!host.isConnected) return;
        prepared++;
        cuts = 0;
        if (prepared === recipe.prep.length) phase = 'ready';
        render();
        if (phase === 'ready') activeAppliance().focus();
      }, 380);
    });

    function activeAppliance() {
      if (recipe.vessel === 'toaster') return toaster;
      if (recipe.vessel === 'pot' || (recipe.boilFirst && !pastaBoiled)) return leftBurner;
      return rightBurner;
    }

    function startCooking(event) {
      if ((phase !== 'ready' && phase !== 'pan-ready') || event.currentTarget !== activeAppliance()) return;
      if (recipe.vessel === 'toaster') {
        phase = 'load';
        render();
        schedule('cook', 650);
        return;
      }
      if (recipe.boilFirst) {
        pour.textContent = pastaBoiled
          ? recipe.ready.map(id => ingredients[id].icon).join('')
          : '💧🍝';
      } else {
        pour.textContent = ['omelet', 'pancake', 'french-toast'].includes(recipe.filling) ? '🥣'
          : [...recipe.prep, ...recipe.ready].map(id => ingredients[id].icon).join('');
      }
      phase = 'place';
      render();
      schedule('load', 420);
    }

    for (const spot of [leftBurner, rightBurner, toaster]) spot.addEventListener('click', startCooking);
    fridge.addEventListener('click', () => {
      if (phase !== 'fridge') return;
      phase = 'finish';
      render();
      actions.querySelector('button')?.focus();
    });
    decorationCanvas.addEventListener('pointerdown', event => {
      if (phase !== 'decorate' || !event.isPrimary || event.button !== 0) return;
      decorationPointer = event.pointerId;
      decorationCanvas.setPointerCapture(decorationPointer);
      decorationPoint = canvasPoint(event);
      paintStroke(decorationPoint, decorationPoint);
    });
    decorationCanvas.addEventListener('pointermove', event => {
      if (phase !== 'decorate' || decorationPointer !== event.pointerId) return;
      const nextPoint = canvasPoint(event);
      paintStroke(decorationPoint, nextPoint);
      decorationPoint = nextPoint;
    });
    decorationCanvas.addEventListener('lostpointercapture', () => {
      decorationPointer = undefined;
    });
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
    attributeFilter: ['hidden', 'aria-hidden', 'aria-label', 'data-state']
  });
  addKitchenEntry();
})();
