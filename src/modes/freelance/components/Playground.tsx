import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Arrow, MagneticLink } from './Bits';
import styles from './Playground.module.css';

/* Made-up businesses for the toy — clearly labelled as such under the preview. */
const businesses = {
  cafe: {
    label: 'Café',
    name: 'Kofi',
    domain: 'kofi.cafe',
    tagline: 'Slow coffee, fast Wi‑Fi.',
    sub: 'Small-batch roasts and a window seat with your name on it.',
    nav: ['Menu', 'Beans', 'Visit'],
    cta: 'See the menu',
    glyph: 'K',
    cards: [
      ['Today', 'Oat flat white'],
      ['Open', '8–18, daily'],
      ['Seats', '24 + one dog'],
    ],
  },
  barber: {
    label: 'Barber',
    name: 'Sharp & Sons',
    domain: 'sharpandsons.hair',
    tagline: 'Fresh cuts since Tuesday.',
    sub: 'Walk in scruffy, walk out with opinions about pomade.',
    nav: ['Cuts', 'Prices', 'Team'],
    cta: 'Book a chair',
    glyph: 'S',
    cards: [
      ['Wait', 'About 10 min'],
      ['Chairs', 'Three'],
      ['Coffee', 'On the house'],
    ],
  },
  florist: {
    label: 'Florist',
    name: 'Petal Office',
    domain: 'petaloffice.shop',
    tagline: 'Flowers for no reason.',
    sub: 'Seasonal bunches, wrapped in paper, delivered by bike.',
    nav: ['Shop', 'Weddings', 'About'],
    cta: 'Send flowers',
    glyph: 'P',
    cards: [
      ['This week', 'Ranunculus'],
      ['Delivery', 'Same day'],
      ['Vase', 'Optional'],
    ],
  },
  bakery: {
    label: 'Bakery',
    name: 'Crumb',
    domain: 'crumb.bakery',
    tagline: 'Bread worth waking up for.',
    sub: 'Sourdough at seven, cinnamon buns until they’re gone.',
    nav: ['Bread', 'Cakes', 'Hours'],
    cta: 'Order ahead',
    glyph: 'C',
    cards: [
      ['Fresh at', '7:00'],
      ['Sold out by', '13:00'],
      ['Crumbs', 'Everywhere'],
    ],
  },
} as const;

const moods = {
  bold: 'Bold',
  calm: 'Calm',
  playful: 'Playful',
  classic: 'Classic',
} as const;

const palettes = {
  ivory: { label: 'Ivory', bg: '#F7F6F2', ink: '#151515', accent: '#F05223', soft: '#E7E2D7' },
  midnight: { label: 'Midnight', bg: '#12141B', ink: '#F2EFE8', accent: '#C6F062', soft: '#262A36' },
  bloom: { label: 'Bloom', bg: '#FBE4E9', ink: '#3A0E1E', accent: '#E2335B', soft: '#F4C4D0' },
  moss: { label: 'Moss', bg: '#E6EBDC', ink: '#1F2A1D', accent: '#4E7A3A', soft: '#CDD8BE' },
  lemon: { label: 'Lemon', bg: '#FFF4C2', ink: '#1C1A10', accent: '#FF6A3D', soft: '#F8E48C' },
} as const;

type Biz = keyof typeof businesses;
type Mood = keyof typeof moods;
type Pal = keyof typeof palettes;
type Device = 'desktop' | 'phone';

// framer-motion 11's AnimatePresence type trips TS 4.9's JSX check; the runtime is fine.
const Presence = AnimatePresence as unknown as React.FC<{
  mode?: 'wait' | 'sync' | 'popLayout';
  initial?: boolean;
  children?: React.ReactNode;
}>;

const keys = <T extends object>(o: T) => Object.keys(o) as (keyof T)[];
const pickOther = <T,>(list: T[], current: T) => {
  const rest = list.filter((x) => x !== current);
  return rest[Math.floor(Math.random() * rest.length)];
};

/** A row of radio "chips" — native radios, so arrow keys and screen readers just work. */
function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  swatch,
}: {
  legend: string;
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  swatch?: (v: T) => React.ReactNode;
}) {
  return (
    <fieldset className={styles.group}>
      <legend className="fl-mono">{legend}</legend>
      <div className={styles.chips}>
        {options.map((o) => (
          <label key={o.value} className={styles.chip}>
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span>
              {swatch?.(o.value)}
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const Dice: React.FC = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    {[
      [8, 8],
      [16, 8],
      [12, 12],
      [8, 16],
      [16, 16],
    ].map(([cx, cy]) => (
      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.5" fill="currentColor" />
    ))}
  </svg>
);

const Playground: React.FC = () => {
  const reduce = useReducedMotion();
  const [biz, setBiz] = useState<Biz>('cafe');
  const [mood, setMood] = useState<Mood>('bold');
  const [pal, setPal] = useState<Pal>('ivory');
  const [device, setDevice] = useState<Device>(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches ? 'phone' : 'desktop'
  );
  const [made, setMade] = useState(1);
  const [spins, setSpins] = useState(0);

  const bump = () => setMade((n) => n + 1);
  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      bump();
    };

  const shuffle = () => {
    setBiz((b) => pickOther(keys(businesses), b));
    setMood((m) => pickOther(keys(moods), m));
    setPal((p) => pickOther(keys(palettes), p));
    setSpins((s) => s + 1);
    bump();
  };

  const nextPalette = () => {
    const list = keys(palettes);
    setPal((p) => list[(list.indexOf(p) + 1) % list.length]);
    bump();
  };

  const b = businesses[biz];
  const p = palettes[pal];
  const words = b.tagline.split(' ');

  return (
    <section id="playground" className={`fl-dark ${styles.playground}`} aria-labelledby="playground-title" data-nav="dark">
      <div className="fl-container">
        <div className={styles.head}>
          <h2 id="playground-title" className={styles.title} data-reveal>
            Play
            <br />
            ground
          </h2>
          <div className={styles.headCopy} data-reveal style={{ ['--d' as string]: 1 }}>
            <p className={styles.intro}>
              Make a website, right here. Pick a business, a mood and a colour — every choice changes the whole page.
              That’s most of what design is.
            </p>
            <p className={`fl-mono ${styles.counter}`}>
              Websites made: <b>{String(made).padStart(2, '0')}</b>
            </p>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.controls} data-reveal>
            <Choice
              legend="Business"
              name="pg-biz"
              value={biz}
              onChange={change(setBiz)}
              options={keys(businesses).map((k) => ({ value: k, label: businesses[k].label }))}
            />
            <Choice
              legend="Mood"
              name="pg-mood"
              value={mood}
              onChange={change(setMood)}
              options={keys(moods).map((k) => ({ value: k, label: moods[k] }))}
            />
            <Choice
              legend="Colour"
              name="pg-pal"
              value={pal}
              onChange={change(setPal)}
              options={keys(palettes).map((k) => ({ value: k, label: palettes[k].label }))}
              swatch={(k) => (
                <i
                  className={styles.swatch}
                  style={{ background: `linear-gradient(135deg, ${palettes[k].bg} 50%, ${palettes[k].accent} 50%)` }}
                  aria-hidden="true"
                />
              )}
            />
            <Choice
              legend="Screen"
              name="pg-device"
              value={device}
              onChange={setDevice}
              options={[
                { value: 'desktop', label: 'Desktop' },
                { value: 'phone', label: 'Phone' },
              ]}
            />
            <button type="button" className={styles.shuffle} onClick={shuffle}>
              <motion.span
                className={styles.dice}
                animate={{ rotate: reduce ? 0 : spins * 360 }}
                transition={{ type: 'spring', stiffness: 160, damping: 14 }}
              >
                <Dice />
              </motion.span>
              Shuffle everything
            </button>
          </div>

          <div className={styles.stage}>
            <div className={styles.frame} data-device={device}>
              <div className={styles.chrome} aria-hidden="true">
                <span />
                <span />
                <span />
                <em>{b.domain}</em>
              </div>

              <div
                className={styles.screen}
                data-mood={mood}
                style={
                  {
                    '--s-bg': p.bg,
                    '--s-ink': p.ink,
                    '--s-accent': p.accent,
                    '--s-soft': p.soft,
                  } as React.CSSProperties
                }
              >
                <p className="fl-sr-only" aria-live="polite">
                  {`Preview: a ${moods[mood].toLowerCase()} ${b.label.toLowerCase()} website called ${b.name}, in the ${p.label} colours.`}
                </p>
                <div className={styles.sNav} aria-hidden="true">
                  <span className={styles.sLogo}>{b.name}</span>
                  <span className={styles.sLinks}>
                    {b.nav.map((n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                  <span className={styles.sBurger} />
                </div>

                <div className={styles.sHero}>
                  <div className={styles.sCopy} aria-hidden="true">
                    <Presence mode="wait" initial={false}>
                      <motion.p key={`${biz}-${mood}`} className={styles.sTitle}>
                        {words.map((w, i) => (
                          <React.Fragment key={i}>
                          <span className={styles.sWordMask}>
                            <motion.span
                              className={styles.sWord}
                              initial={reduce ? false : { y: '110%' }}
                              animate={{ y: '0%' }}
                              exit={reduce ? undefined : { y: '-110%' }}
                              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                            >
                              {w}
                            </motion.span>
                          </span>{' '}
                          </React.Fragment>
                        ))}
                      </motion.p>
                    </Presence>
                    <p className={styles.sSub}>{b.sub}</p>
                    <span className={styles.sBtn}>{b.cta}</span>
                  </div>

                  <button type="button" className={styles.sArt} onClick={nextPalette}>
                    <span className="fl-sr-only">Try the next colour palette</span>
                    <i className={`${styles.shape} ${styles.s1}`} aria-hidden="true">
                      <b>{b.glyph}</b>
                    </i>
                    <i className={`${styles.shape} ${styles.s2}`} aria-hidden="true" />
                    <i className={`${styles.shape} ${styles.s3}`} aria-hidden="true" />
                  </button>
                </div>

                <div className={styles.sCards} aria-hidden="true">
                  {b.cards.map(([k, v]) => (
                    <div key={k} className={styles.sCard}>
                      <span>{k}</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <p className={`fl-mono ${styles.note}`}>Made-up businesses. Real design decisions. Psst — click the shapes.</p>
          </div>
        </div>

        <div className={styles.outro} data-reveal>
          <p>Made one you like?</p>
          <MagneticLink href="#contact" className={styles.outroLink}>
            Let’s build the real one <Arrow />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
};

export default Playground;
