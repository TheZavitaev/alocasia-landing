// Main app for Оказия landing

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ---------- Helpers ----------
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}

function formatPrice(n, lang) {
  const s = n.toLocaleString('ru-RU');
  return lang === 'en' ? `${n.toLocaleString('en-US')} ₽` : `${s} ₽`;
}

// ---------- Nav ----------
function Nav({ lang, setLang, t }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-brand">О<b>казия</b></div>
        <nav className="nav-links">
          {t.nav.map((n, i) => (
            <a key={i} href={`#s${i+1}`}>{n}</a>
          ))}
        </nav>
        <div className="nav-right">
          <span className="lang-toggle">
            <button className={lang === 'ru' ? 'on' : ''} onClick={() => setLang('ru')}>RU</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </span>
          <span className="cart-pill"><span className="dot"></span>{lang === 'ru' ? 'Корзина · 0' : 'Cart · 0'}</span>
        </div>
      </div>
    </header>
  );
}

// ---------- Hero ----------
function Hero({ lang, t, palette }) {
  const hero = window.PLANTS[3]; // Regal Shield as hero
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="eyebrow reveal in" style={{ marginBottom: 24 }}>{t.hero_eyebrow}</div>
            <h1 className="hero-title">
              <span className="line"><span>{t.hero_title_1}</span></span>
              <span className="line"><span className="ital">{t.hero_title_2}</span></span>
              <span className="line"><span>{t.hero_title_3}</span></span>
              <span className="line"><span className="ital">{t.hero_title_4}</span></span>
            </h1>
            <p className="hero-sub reveal">{t.hero_sub}</p>
            <div className="hero-ctas reveal">
              <a href="#s1" className="btn primary">{t.hero_cta}<span className="arrow">→</span></a>
              <a href="#s4" className="btn ghost">{t.hero_cta_sub}</a>
            </div>
          </div>
          <div className="hero-plant reveal">
            <div className="hp-meta">
              {lang === 'ru' ? 'Обложка · Октябрь' : 'Cover · October'}
            </div>
            <img className="hp-photo" src={hero.photo_detail} alt={hero.latin} loading="eager" />
            <div className="hp-latin">
              {hero.latin}
              <small>{lang === 'ru' ? hero.common_ru : hero.common_en}</small>
            </div>
          </div>
        </div>

        <div className="hero-meta reveal">
          <div className="hero-meta-item">
            {lang === 'ru' ? 'Опыт' : 'Experience'}
            <b>{lang === 'ru' ? '7 лет' : '7 yrs'}</b>
          </div>
          <div className="hero-meta-item">
            {lang === 'ru' ? 'Сортов' : 'Varieties'}
            <b>09</b>
          </div>
          <div className="hero-meta-item">
            {lang === 'ru' ? 'Доставка' : 'Shipping'}
            <b>{lang === 'ru' ? '1–5 дней' : '1–5 days'}</b>
          </div>
          <div className="hero-meta-item">
            {lang === 'ru' ? 'Гарантия' : 'Warranty'}
            <b>14</b>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Catalog ----------
function CatalogCard({ p, i, lang, palette, onPick }) {
  return (
    <button className="card reveal" onClick={() => onPick(p.id)}>
      <div className="idx">
        <span>№ 0{i+1} / 09</span>
        <span>{p.rare ? (lang === 'ru' ? 'РЕДКИЙ' : 'RARE') : ''}</span>
      </div>
      <div className="leaf-area">
        <img className="card-photo" src={p.photo} alt={p.latin} loading="lazy" />
      </div>
      <div>
        <div className="title-row">
          <div className="name"><em>{lang === 'ru' ? p.common_ru : p.common_en}</em></div>
          <div className="price">{formatPrice(p.price, lang)}</div>
        </div>
        <div className="latin">{p.latin}</div>
      </div>
      <div className="care-preview">
        <div className="cp-head">{lang === 'ru' ? 'Как за ней ухаживать' : 'How to keep it alive'}</div>
        <div className="cp-note">{lang === 'ru' ? p.note_ru : p.note_en}</div>
        <dl>
          <dt>{lang === 'ru' ? 'Свет' : 'Light'}</dt>
          <dd>{lang === 'ru' ? p.light : p.light_en}</dd>
          <dt>{lang === 'ru' ? 'Полив' : 'Water'}</dt>
          <dd>{lang === 'ru' ? p.water : p.water_en}</dd>
          <dt>{lang === 'ru' ? 'Влажность' : 'Humidity'}</dt>
          <dd>{p.humidity}</dd>
          <dt>{lang === 'ru' ? 'Сложность' : 'Level'}</dt>
          <dd>{lang === 'ru' ? p.difficulty : p.difficulty_en}</dd>
        </dl>
      </div>
    </button>
  );
}

function Catalog({ lang, t, palette, onPick }) {
  return (
    <section className="section" id="s1">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{t.catalog_eyebrow}</span>
          <h2 className="title"><em>{t.catalog_title}</em></h2>
          <span className="sub">{t.catalog_sub}</span>
        </div>
        <div className="catalog">
          {window.PLANTS.map((p, i) => (
            <CatalogCard key={p.id} p={p} i={i} lang={lang} palette={palette} onPick={onPick} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Detail: growth over time ----------
// Growth stages are shared photos that represent plant size over time.
// Variety picker tints meta text; photo series stays consistent.
function Detail({ lang, t, palette, currentId, setCurrentId }) {
  const [stageIdx, setStageIdx] = useState(2);
  const stages = window.GROWTH_STAGES_PHOTOS;
  const plant = window.PLANTS.find(p => p.id === currentId) || window.PLANTS[0];
  const stage = stages[stageIdx];

  return (
    <section className="section" id="s2">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{t.detail_eyebrow}</span>
          <h2 className="title"><em>{t.detail_title.split('\n')[0]}</em><br/>{t.detail_title.split('\n')[1]}</h2>
          <span className="sub">{t.detail_sub}</span>
        </div>

        <div className="detail reveal">
          <div className="detail-picker">
            {window.PLANTS.map((p, i) => (
              <button
                key={p.id}
                className={`picker-item ${p.id === currentId ? 'on' : ''}`}
                onClick={() => setCurrentId(p.id)}
              >
                <span className="num">0{i+1}</span>
                <span className="pi-name">{lang === 'ru' ? p.common_ru : p.common_en}</span>
                <span>{formatPrice(p.price, lang)}</span>
              </button>
            ))}
          </div>

          <div className="growth-stage">
            <div className="growth-canvas">
              <div className="growth-label">
                {lang === 'ru' ? 'Возраст' : 'Age'}
                <b>{lang === 'ru' ? stage.ru : stage.en}</b>
              </div>
              <div className="growth-stats">
                <span>{lang === 'ru' ? 'Высота' : 'Height'}<b>{lang === 'ru' ? stage.h_ru : stage.h_en}</b></span>
                <span>{lang === 'ru' ? 'Листьев' : 'Leaves'}<b>{stage.leaves}</b></span>
                <span>{lang === 'ru' ? 'Сорт' : 'Variety'}<b>{lang === 'ru' ? plant.common_ru : plant.common_en}</b></span>
              </div>

              <div className="growth-photo-wrap">
                {stages.map((s, i) => (
                  <div
                    key={s.k}
                    className={`growth-photo ${i === stageIdx ? 'on' : ''}`}
                    style={{
                      transform: `translate(-50%, 0) scale(${s.scale})`,
                    }}
                  >
                    <img
                      src={s.photo}
                      alt={`${s.en} stage`}
                      style={{ objectPosition: s.crop }}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
              <div className="growth-floor"></div>
            </div>
            <div className="growth-controls">
              <div className="growth-track">
                <div className="fill" style={{ width: `${(stageIdx / (stages.length - 1)) * 100}%` }}></div>
              </div>
              <div className="growth-ticks">
                {stages.map((s, i) => (
                  <button key={s.k} className={i === stageIdx ? 'on' : ''} onClick={() => setStageIdx(i)}>
                    {lang === 'ru' ? s.ru : s.en}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Care ----------
function Care({ lang, t }) {
  return (
    <section className="section" id="s3">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{t.care_eyebrow}</span>
          <h2 className="title"><em>{t.care_title}</em></h2>
          <span className="sub">{lang === 'ru'
            ? 'Шесть правил, которые превращают «ещё одно комнатное растение» в тропический артефакт.'
            : 'Six rules that turn “another houseplant” into a tropical artefact.'}</span>
        </div>
        <div className="care-grid">
          {window.CARE_RULES.map((r, i) => (
            <div key={r.n} className="care-item reveal">
              <span className="num">№ {r.n}</span>
              <h3>{lang === 'ru' ? r.ru_t : r.en_t}</h3>
              <p>{lang === 'ru' ? r.ru_b : r.en_b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- About ----------
function About({ lang, t }) {
  return (
    <section className="section" id="s4">
      <div className="wrap">
        <div className="eyebrow reveal" style={{ marginBottom: 28 }}>{t.about_eyebrow}</div>
        <div className="about">
          <h2 className="about-title reveal">
            {t.about_title.split('\n').map((line, i) => (
              <React.Fragment key={i}>{i === 1 ? <em>{line}</em> : line}{i < 2 ? <br/> : null}</React.Fragment>
            ))}
          </h2>
          <div className="about-body reveal">
            {lang === 'ru' ? (
              <>
                <p>Семь лет назад мы привезли первую <strong>Alocasia zebrina</strong> из Индонезии — и влюбились так, что пришлось освободить под неё квартиру. Сегодня «Оказия» — это частная оранжерея на восьмом этаже жилого дома: девять сортов, климат-контроль, собственный карантинный бокс.</p>
                <p>Мы не перекупщики. Каждое растение мы выращиваем и адаптируем сами — минимум три месяца. Отправляем только те клубни, которые уже пережили русскую зиму на нашем подоконнике.</p>
              </>
            ) : (
              <>
                <p>Seven years ago we brought our first <strong>Alocasia zebrina</strong> home from Indonesia — and fell so hard we had to clear an apartment for it. Today Okazia is a private greenhouse on the eighth floor: nine varieties, climate control, a dedicated quarantine box.</p>
                <p>We are not resellers. Every plant is grown and acclimated in-house — a minimum of three months. We only ship tubers that have already survived a Russian winter on our windowsill.</p>
              </>
            )}
            <div className="about-stats">
              <div className="about-stat">
                <b><em>340+</em></b>
                <span>{lang === 'ru' ? 'Растений отправлено' : 'Plants shipped'}</span>
              </div>
              <div className="about-stat">
                <b><em>98%</em></b>
                <span>{lang === 'ru' ? 'Приживаемость' : 'Survival rate'}</span>
              </div>
              <div className="about-stat">
                <b><em>14д</em></b>
                <span>{lang === 'ru' ? 'Гарантия возврата' : 'Return window'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Order ----------
function Order({ lang, t, palette, currentId }) {
  const plant = window.PLANTS.find(p => p.id === currentId) || window.PLANTS[0];
  const [pot, setPot] = useState('standard');
  const [ship, setShip] = useState('courier');
  const potPrice = pot === 'ceramic' ? 1400 : pot === 'terracotta' ? 900 : 0;
  const shipPrice = ship === 'pickup' ? 0 : ship === 'express' ? 800 : 450;
  const total = plant.price + potPrice + shipPrice;

  return (
    <section className="section" id="s5">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">{t.order_eyebrow}</span>
          <h2 className="title"><em>{t.order_title}</em></h2>
          <span className="sub">{lang === 'ru'
            ? 'Форма ни к чему не обязывает — мы свяжемся, согласуем окно доставки и упаковку.'
            : 'No obligation — we’ll message you to confirm timing and packaging.'}</span>
        </div>

        <div className="order reveal">
          <div className="order-summary">
            <div className="os-plant">
              <div>
                <div className="os-name"><em>{lang === 'ru' ? plant.common_ru : plant.common_en}</em></div>
                <div className="os-latin">{plant.latin}</div>
              </div>
              <div className="os-price">{formatPrice(plant.price, lang)}</div>
            </div>
            <div className="os-leaf">
              <img src={plant.photo} alt={plant.latin} loading="lazy" />
            </div>
            <div className="os-rows">
              <div className="row"><span>{lang === 'ru' ? 'Горшок' : 'Pot'}</span><b>{pot === 'standard' ? (lang === 'ru' ? 'Включён' : 'Included') : formatPrice(potPrice, lang)}</b></div>
              <div className="row"><span>{lang === 'ru' ? 'Доставка' : 'Shipping'}</span><b>{shipPrice === 0 ? (lang === 'ru' ? 'Самовывоз' : 'Pickup') : formatPrice(shipPrice, lang)}</b></div>
              <div className="row"><span>{lang === 'ru' ? 'Гарантия' : 'Guarantee'}</span><b>{lang === 'ru' ? '14 дней' : '14 days'}</b></div>
            </div>
            <div className="os-total">
              <span>{lang === 'ru' ? 'Итого' : 'Total'}</span>
              <b><em>{formatPrice(total, lang)}</em></b>
            </div>
          </div>

          <form className="order-form" onSubmit={e => e.preventDefault()}>
            <div className="field">
              <label>{lang === 'ru' ? 'Имя' : 'Name'}</label>
              <input placeholder={lang === 'ru' ? 'Анна' : 'Anna'} />
            </div>
            <div className="field">
              <label>{lang === 'ru' ? 'Телефон' : 'Phone'}</label>
              <input placeholder="+7 ___ ___ __ __" />
            </div>
            <div className="field full">
              <label>Email</label>
              <input placeholder="anna@okazia.ru" />
            </div>
            <div className="field full pill-group">
              <label>{lang === 'ru' ? 'Горшок' : 'Pot'}</label>
              <div className="pills">
                {[
                  { k: 'standard', ru: 'Стандарт · 0 ₽', en: 'Standard · 0 ₽' },
                  { k: 'terracotta', ru: 'Терракота · 900 ₽', en: 'Terracotta · 900 ₽' },
                  { k: 'ceramic', ru: 'Керамика · 1 400 ₽', en: 'Ceramic · 1 400 ₽' },
                ].map(o => (
                  <button type="button" key={o.k} className={`pill ${pot === o.k ? 'on' : ''}`} onClick={() => setPot(o.k)}>
                    {lang === 'ru' ? o.ru : o.en}
                  </button>
                ))}
              </div>
            </div>
            <div className="field full pill-group">
              <label>{lang === 'ru' ? 'Доставка' : 'Shipping'}</label>
              <div className="pills">
                {[
                  { k: 'pickup', ru: 'Самовывоз · 0 ₽', en: 'Pickup · 0 ₽' },
                  { k: 'courier', ru: 'Курьер · 450 ₽', en: 'Courier · 450 ₽' },
                  { k: 'express', ru: 'Экспресс · 800 ₽', en: 'Express · 800 ₽' },
                ].map(o => (
                  <button type="button" key={o.k} className={`pill ${ship === o.k ? 'on' : ''}`} onClick={() => setShip(o.k)}>
                    {lang === 'ru' ? o.ru : o.en}
                  </button>
                ))}
              </div>
            </div>
            <div className="field full">
              <label>{lang === 'ru' ? 'Комментарий' : 'Note'}</label>
              <textarea rows="2" placeholder={lang === 'ru' ? 'Особые пожелания, адрес…' : 'Special requests, address…'}></textarea>
            </div>
            <div className="order-submit">
              <span className="note">{lang === 'ru' ? 'Нажимая, вы соглашаетесь с политикой обработки данных.' : 'By submitting you agree to our data policy.'}</span>
              <button type="submit" className="btn primary">{lang === 'ru' ? 'Оформить' : 'Checkout'}<span className="arrow">→</span></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ---------- Footer ----------
function Footer({ lang }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{ fontSize: 24, marginBottom: 16 }}>О<b>казия</b></div>
            <div>{lang === 'ru' ? 'Частная оранжерея' : 'Private greenhouse'}</div>
            <div>{lang === 'ru' ? 'Москва, с 2019' : 'Moscow, est. 2019'}</div>
          </div>
          <div>
            <h5>{lang === 'ru' ? 'Каталог' : 'Catalog'}</h5>
            <a>Polly</a><a>Zebrina</a><a>Frydek</a><a>Dragon Scale</a>
          </div>
          <div>
            <h5>{lang === 'ru' ? 'Контакты' : 'Contact'}</h5>
            <div>hello@okazia.ru</div>
            <div>+7 495 000 00 00</div>
            <div>{lang === 'ru' ? 'Пн–Сб · 11–19' : 'Mon–Sat · 11–19'}</div>
          </div>
          <div>
            <h5>{lang === 'ru' ? 'Соцсети' : 'Social'}</h5>
            <a>Telegram</a><a>Instagram</a><a>Pinterest</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 {lang === 'ru' ? 'Оказия. Все листья свои.' : 'Okazia. All leaves our own.'}</span>
          <span>{lang === 'ru' ? 'Сайт любовно собран вручную' : 'Hand-crafted site'}</span>
        </div>
      </div>
    </footer>
  );
}

// ---------- Tweaks panel ----------
function Tweaks({ visible, palette, setPaletteKey, paletteKey, theme, setTheme, lang }) {
  if (!visible) return null;
  const keys = Object.keys(window.PALETTES);
  return (
    <div className="tweaks-panel">
      <h4>
        <span>Tweaks</span>
        <span style={{ opacity: 0.6 }}>Оказия</span>
      </h4>
      <div className="row-tw">
        <label>{lang === 'ru' ? 'Палитра' : 'Palette'}</label>
        <div className="palette-row">
          {keys.map(k => {
            const p = window.PALETTES[k];
            const sw = p.swatch;
            return (
              <button
                key={k}
                className={`palette-btn ${paletteKey === k ? 'on' : ''}`}
                title={lang === 'ru' ? p.label_ru : p.label_en}
                onClick={() => setPaletteKey(k)}
              >
                <i style={{ background: sw[0] }}></i>
                <i style={{ background: sw[1] }}></i>
                <i style={{ background: sw[2] }}></i>
                <i style={{ background: p[theme].accent }}></i>
              </button>
            );
          })}
        </div>
        <div style={{ fontSize: 10, letterSpacing: '0.08em', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
          {lang === 'ru' ? window.PALETTES[paletteKey].label_ru : window.PALETTES[paletteKey].label_en}
        </div>
      </div>
      <div className="row-tw">
        <label>{lang === 'ru' ? 'Тема' : 'Theme'}</label>
        <div className="theme-toggle">
          <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')}>{lang === 'ru' ? 'Тёмная' : 'Dark'}</button>
          <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')}>{lang === 'ru' ? 'Светлая' : 'Light'}</button>
        </div>
      </div>
    </div>
  );
}

// ---------- App ----------
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "paletteKey": "emerald",
  "theme": "dark"
}/*EDITMODE-END*/;

function App() {
  const [lang, setLang] = useState('ru');
  const [paletteKey, setPaletteKey] = useState(TWEAK_DEFAULTS.paletteKey);
  const [theme, setTheme] = useState(TWEAK_DEFAULTS.theme);
  const [currentId, setCurrentId] = useState('polly');
  const [tweaksVisible, setTweaksVisible] = useState(false);

  const palette = window.PALETTES[paletteKey][theme];
  const t = window.COPY[lang];

  // Apply palette as CSS vars
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(palette).forEach(([k, v]) => {
      root.style.setProperty(`--${k.replace('_','-')}`, v);
    });
  }, [palette]);

  // Tweaks protocol
  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === '__activate_edit_mode') setTweaksVisible(true);
      if (d.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Persist tweaks
  useEffect(() => {
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits: { paletteKey, theme },
    }, '*');
  }, [paletteKey, theme]);

  // Scroll reveal
  useReveal();

  // Smooth scroll when picking from catalog
  const onPick = (id) => {
    setCurrentId(id);
    const el = document.getElementById('s2');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero lang={lang} t={t} palette={palette} />
      <Catalog lang={lang} t={t} palette={palette} onPick={onPick} />
      <Detail lang={lang} t={t} palette={palette} currentId={currentId} setCurrentId={setCurrentId} />
      <Care lang={lang} t={t} />
      <About lang={lang} t={t} />
      <Order lang={lang} t={t} palette={palette} currentId={currentId} />
      <Footer lang={lang} />
      <Tweaks
        visible={tweaksVisible}
        palette={palette}
        paletteKey={paletteKey}
        setPaletteKey={setPaletteKey}
        theme={theme}
        setTheme={setTheme}
        lang={lang}
      />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
