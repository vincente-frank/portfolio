// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const two = section.querySelector('.op-two');
    const rule = section.querySelector('.op-rule');
    const rows = [...section.querySelectorAll('.op-say > .l-a')];
    motionKit.measure(() => {
      motionKit.set(section, { '--opening-run': `${two.offsetTop}px`, '--opening-slit': `${rule.offsetLeft}px` });
      rows.forEach((row, i) => motionKit.set(row.firstElementChild, { '--opening-row': `${rule.offsetLeft - row.offsetLeft}px`, '--opening-step': i }));
    });
  });

  // scene-script:month
  motionKit.scene("month", () => {
    { const section = document.getElementById("month"), board = section.querySelector(".mo-board"); motionKit.measure(() => motionKit.set(section, { "--month-board-w": board.clientWidth + "px", "--month-board-h": board.clientHeight + "px" })); }
    { const items = [["#month .mo-tasks > li:nth-of-type(1)", "is-on", false, [0.012]], ["#month .mo-tasks > li:nth-of-type(2)", "is-on", false, [0.262]], ["#month .mo-tasks > li:nth-of-type(3)", "is-on", false, [0.512]], ["#month .mo-tasks > li:nth-of-type(4)", "is-on", false, [0.762]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#month"), "0% 0%", "100% 100%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:clients
  motionKit.scene('clients', () => {
    const title = document.querySelector('#clients .cl-title');
    const a = title.querySelector('.cl-half--a');
    const b = title.querySelector('.cl-half--b');
    const wide = matchMedia('(min-width: 701px)');
    motionKit.measure(() => {
      const cx = title.clientWidth / 2;
      if (wide.matches) {
        const gap = parseFloat(getComputedStyle(title).fontSize) * 0.26;
        const start = cx - (a.offsetWidth + gap + b.offsetWidth) / 2;
        motionKit.set(a, { '--clients-x': `${start - a.offsetLeft}px`, '--clients-y': '0px' });
        motionKit.set(b, { '--clients-x': `${start + a.offsetWidth + gap - b.offsetLeft}px`, '--clients-y': '0px' });
      } else {
        const cy = title.clientHeight / 2;
        motionKit.set(a, { '--clients-x': `${cx - a.offsetWidth / 2 - a.offsetLeft}px`, '--clients-y': `${cy - a.offsetHeight - a.offsetTop}px` });
        motionKit.set(b, { '--clients-x': `${cx - b.offsetWidth / 2 - b.offsetLeft}px`, '--clients-y': `${cy - b.offsetTop}px` });
      }
    });
  });

  // scene-script:switch
  motionKit.scene("switch", () => {
    { const items = [["#switch .sw-tiles > li:nth-of-type(1)", "is-done", false, [0.30333]], ["#switch .sw-tiles > li:nth-of-type(2)", "is-done", false, [0.63667]], ["#switch .sw-tiles > li:nth-of-type(3)", "is-done", false, [0.97]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#switch"), "0% 0%", "100% 100%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:team
  motionKit.scene('team', () => {
    const row = document.querySelector('#team .tm-row');
    const cards = [...row.children];
    motionKit.measure(() => {
      const middle = (cards.length - 1) / 2;
      cards.forEach((card, i) => motionKit.set(card, {
        '--team-x': `${row.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + (i - middle) * 16}px`,
        '--team-y': `${row.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2) + (i % 2 ? -12 : 12)}px`
      }));
    });
  });

  // scene-script:reviews
  motionKit.scene('reviews', () => {
    const sheets = [...document.querySelectorAll('#reviews .rv-stack > li')];
    motionKit.measure(() => {
      let at = 0;
      sheets.slice(0, -1).forEach((sheet, i) => {
        at += sheet.offsetHeight + parseFloat(getComputedStyle(sheet).marginBottom);
        motionKit.set(sheet, { '--reviews-at': `${at}px`, '--reviews-top': `${parseFloat(getComputedStyle(sheets[i + 1]).top) || 0}px` });
      });
    });
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const footer = document.getElementById('footer');
    const word = footer.querySelector('.ft-word');
    const ghost = footer.querySelector('.ghost');
    motionKit.measure(() => motionKit.set(footer, {
      '--footer-run': `${document.documentElement.offsetHeight - motionKit.box(word).y}px`,
      '--footer-from': parseFloat(getComputedStyle(ghost).fontSize) / parseFloat(getComputedStyle(word).fontSize)
    }));
  });
}
