const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { parseHTML } = require('linkedom');

function loadPortfolio(savedLanguage) {
  const root = path.resolve(__dirname, '..');
  const { document, window } = parseHTML(fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
  window.Element.prototype.getBoundingClientRect = () => ({ top: 1000 });
  const storage = new Map(savedLanguage ? [['hoatheomua-language', savedLanguage]] : []);
  const context = vm.createContext({
    document, NodeFilter: { SHOW_TEXT: 4 },
    window: { innerHeight: 800, scrollY: 0, addEventListener() {} },
    localStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) }
  });
  vm.runInContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(path.join(root, 'script.js'), 'utf8'), context);
  return { document, window, context, storage };
}

test('business problem tabs show one workstream and preserve selection when switching languages', () => {
  const { document, window } = loadPortfolio();
  const tabs = [...document.querySelectorAll('#problem [role="tab"]')];
  const panels = [...document.querySelectorAll('#problem [role="tabpanel"]')];
  assert.equal(tabs.length, 3);
  assert.equal(panels.length, 3);
  for (const selected of [0, 1, 2, 0]) {
    tabs[selected].dispatchEvent(new window.Event('click'));
    tabs.forEach((tab, index) => {
      assert.equal(tab.getAttribute('aria-selected'), String(index === selected));
      assert.equal(tab.getAttribute('tabindex'), index === selected ? '0' : '-1');
      assert.equal(document.getElementById(tab.getAttribute('aria-controls')).hidden, index !== selected);
    });
    document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
    assert.equal(panels.filter(panel => !panel.hidden).length, 1);
    assert.equal(panels[selected].hidden, false);
  }
});

test('solution tabs separate workstreams while preserving image galleries and language selection', () => {
  const { document, window } = loadPortfolio();
  const tabs = [...document.querySelectorAll('#solution [role="tab"]')];
  const panels = [...document.querySelectorAll('#solution [role="tabpanel"]')];
  assert.equal(tabs.length, 2);
  assert.equal(panels.length, 2);
  assert.equal(panels[0].querySelectorAll('#solution-flower-wireframes img').length, 5);
  for (const index of [0, 1, 0]) {
    tabs[index].dispatchEvent(new window.Event('click'));
    document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
    panels.forEach((panel, position) => assert.equal(panel.hidden, position !== index));
    assert.equal(tabs[index].getAttribute('aria-selected'), 'true');
  }
});

test('analysis tabs switch independently and retain selection across languages and keyboard navigation', () => {
  const { document, window } = loadPortfolio();
  const tabs = [...document.querySelectorAll('#analysis [role="tab"]')];
  const panels = [...document.querySelectorAll('#analysis [role="tabpanel"]')];
  assert.equal(tabs.length, 3);
  assert.equal(panels.length, 3);
  const expectSelected = (selected) => {
    tabs.forEach((tab, index) => {
      assert.equal(tab.getAttribute('aria-selected'), String(index === selected));
      assert.equal(tab.getAttribute('tabindex'), index === selected ? '0' : '-1');
      assert.equal(panels[index].hidden, index !== selected);
    });
  };
  expectSelected(0);
  tabs[1].dispatchEvent(new window.Event('click'));
  expectSelected(1);
  document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
  expectSelected(1);
  const next = new window.Event('keydown', { cancelable: true });
  next.key = 'ArrowRight';
  tabs[1].dispatchEvent(next);
  expectSelected(2);
  assert.equal(document.querySelector('#problem [aria-selected="true"]').id, 'problem-tab-flower');
});

test('requirements tabs group stories and preserve disclosure state across switches', () => {
  const { document, window } = loadPortfolio();
  const tabs = [...document.querySelectorAll('#requirements [role="tab"]')];
  assert.equal(tabs.length, 3);
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  assert.deepEqual(panels.map(panel => panel.querySelectorAll('.requirement-card').length), [2, 4, 2]);
  const trigger = panels[0].querySelector('.requirement-trigger');
  trigger.dispatchEvent(new window.Event('click'));
  for (const selected of [1, 2, 0]) {
    tabs[selected].dispatchEvent(new window.Event('click'));
    assert.equal(panels.filter(panel => !panel.hidden).length, 1);
    assert.equal(panels[selected].hidden, false);
  }
  assert.equal(trigger.getAttribute('aria-expanded'), 'true');
});

test('language controls translate content, metadata and dynamic requirements and restore English', () => {
  const { document, window, storage } = loadPortfolio();
  const english = document.querySelector('main').textContent;
  document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
  assert.equal(document.documentElement.lang, 'vi');
  assert.equal(document.querySelector('#hero-title').textContent, 'Hoa Theo Mùa');
  assert.equal(document.title, 'Hoa Theo Mùa');
  assert.match(document.querySelector('.hero-details').textContent, /Thực tập sinh Business Analyst/);
  assert.match(document.querySelector('#problem [role=tab]').textContent, /Tạo ảnh hoa bằng AI/);
  assert.match(document.querySelector('meta[name="description"]').content, /Tạo ảnh hoa bằng AI/);
  assert.equal(document.querySelector('[data-language="vi"]').getAttribute('aria-pressed'), 'true');
  assert.equal(storage.get('hoatheomua-language'), 'vi');
  document.querySelector('[data-language="en"]').dispatchEvent(new window.Event('click'));
  assert.equal(document.documentElement.lang, 'en');
  assert.equal(document.querySelector('#hero-title').textContent, 'Hoa Theo Mua');
  assert.equal(document.title, 'Hoa Theo Mua');
  assert.equal(document.querySelector('main').textContent, english);
  assert.equal(document.querySelector('[data-language="vi"]').getAttribute('aria-pressed'), 'false');
});

test('Vietnamese BACCM definitions retain accents without encoding replacements', () => {
  const { document } = loadPortfolio('vi');
  const cards = document.querySelectorAll('#problem .baccm-concepts');
  assert.equal(cards.length, 3);
  for (const card of cards) {
    const definitions = card.querySelectorAll('dd');
    assert.equal(definitions.length, 6);
    for (const [index, definition] of [...definitions].entries()) {
      assert.doesNotMatch(definition.textContent, /[?\uFFFD]/);
      if (index !== 3) assert.match(definition.textContent, /[\u1EA0-\u1EF9]/);
    }
  }
});

test('project summary translates even without its dictionary entry', () => {
  const { document, window, context } = loadPortfolio();
  vm.runInContext("delete vietnameseTranslations['Project Summary']", context);
  document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
  assert.equal(document.querySelector('#summary-title').textContent, 'Tổng kết dự án');
  assert.match(document.querySelector('a[href="#summary"]').textContent, /Tổng kết dự án/);
});

test('all reader-facing English text has a Vietnamese translation', () => {
  const { context } = loadPortfolio();
  const missing = vm.runInContext(`(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const missing = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script, style, .language-switch, code, [data-text-vi]')) continue;
      const source = node.nodeValue.replace(/\\s+/g, ' ').trim();
      if (!/[a-z]/i.test(source) || /^(HoaTheoMua|[ABC]|(?:AI|ADM)-US-___)$/.test(source)) continue;
      if (!(source in vietnameseTranslations)) missing.push(source);
    }
    return missing;
  })()`, context);
  assert.equal(JSON.stringify(missing), '[]');
});

test('related rules link to the correct hidden panels', () => {
  const { document, window } = loadPortfolio();
  assert.equal(document.querySelectorAll('.requirement-card').length, 8);
  assert.equal(document.querySelectorAll('.acceptance-criterion').length, 46);
  const ruleLink = document.querySelector('#requirements-ai .related-rules a');
  ruleLink.dispatchEvent(new window.Event('click', { bubbles: true }));
  assert.equal(document.querySelector('#analysis-tab-flower').getAttribute('aria-selected'), 'true');
  assert.ok(document.getElementById(ruleLink.getAttribute('href').slice(1)));
});

test('card editing uses the purchased range and generation starts manually in both languages', () => {
  const { document, window } = loadPortfolio();
  assert.match(document.querySelector('#CARD-US-003-AC-004').textContent, /within the selected and paid range/);
  assert.match(document.querySelector('#CARD-US-003-AC-005').textContent, /outside the selected and paid range/);
  assert.match(document.querySelector('#CARD-US-002-AC-003').textContent, /starts AI card creation manually/);
  assert.match(document.querySelector('#CARD-US-002-AC-003').textContent, /first generation counts toward the daily quota/);
  assert.match(document.querySelector('#rule-br-048').textContent, /not allowed when it is exhausted/);
  document.querySelector('[data-language="vi"]').dispatchEvent(new window.Event('click'));
  assert.match(document.querySelector('#CARD-US-003-AC-004').textContent, /nằm trong khoảng đã chọn và thanh toán/);
  assert.match(document.querySelector('#CARD-US-003-AC-005').textContent, /nằm ngoài khoảng đã chọn và thanh toán/);
  assert.match(document.querySelector('#CARD-US-002-AC-003').textContent, /tự nhấn tạo thiệp/);
  assert.match(document.querySelector('#CARD-US-002-AC-003').textContent, /không được thực hiện nếu đã hết lượt/);
});
