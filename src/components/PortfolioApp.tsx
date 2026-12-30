'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ACCOUNTS,
  BRANDS,
  CERTIFICATES,
  EXPERIENCE_TABS,
  EXPERIENCES,
  FEEDS,
  REELS,
  RESULTS,
  rb,
  type CertificateItem,
  type FeedItem,
  type Lang,
} from '@/data/portfolio';
import { Bi } from './Bi';

const PINK_BG_STYLE = {
  backgroundImage: 'linear-gradient(#b81e6a66, #b81e6a66), url(assets/images/bg.webp)',
};

const EASE = [0.22, 1, 0.36, 1] as const;

const REVEAL = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: EASE },
};

const ROTATIONS = [-5, 3, -2, 6, -3, 4, -6];

const isPanoramic = (g: FeedItem) => /^o\d/.test(g.id);
const feedPic = (id: string, k: number) => `assets/images/${id}${k ? `_${k + 1}` : ''}.webp`;

type ModalState =
  | { kind: 'feed'; items: FeedItem[]; index: number; initialSlide?: number }
  | { kind: 'cert'; items: CertificateItem[]; index: number }
  | null;

function DraggableSticker({
  className,
  src,
  style,
}: {
  className: string;
  src: string;
  style: React.CSSProperties;
}) {
  const pos = useRef({ x: 0, y: 0 });
  const start = useRef<[number, number] | null>(null);
  const elRef = useRef<HTMLImageElement>(null);

  return (
    <motion.img
      ref={elRef}
      className={className}
      src={src}
      alt=""
      draggable={false}
      style={style}
      initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
      onPointerDown={(e) => {
        start.current = [e.clientX - pos.current.x, e.clientY - pos.current.y];
        e.currentTarget.setPointerCapture(e.pointerId);
        e.preventDefault();
      }}
      onPointerMove={(e) => {
        if (!start.current || !elRef.current) return;
        pos.current.x = e.clientX - start.current[0];
        pos.current.y = e.clientY - start.current[1];
        elRef.current.style.transform = `translate(${pos.current.x}px,${pos.current.y}px)`;
      }}
      onPointerUp={() => {
        start.current = null;
      }}
      onPointerCancel={() => {
        start.current = null;
      }}
    />
  );
}

function PanoramicStrip({ item }: { item: FeedItem }) {
  const vpRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const dragStart = useRef<[number, number] | null>(null);

  const updateBar = useCallback(() => {
    const v = vpRef.current;
    const b = barRef.current;
    if (!v || !b) return;
    const m = v.scrollWidth - v.clientWidth;
    const w = Math.min(1, v.clientWidth / v.scrollWidth);
    b.style.width = `${w * 100}%`;
    b.style.transform = `translateX(${m > 0 ? (v.scrollLeft / m) * (1 / w - 1) * 100 : 0}%)`;
  }, []);

  useEffect(() => {
    updateBar();
  }, [updateBar]);

  const scrollStep = (dir: number) => {
    const v = vpRef.current;
    if (v) v.scrollBy({ left: dir * v.clientHeight * 0.8, behavior: 'smooth' });
  };

  return (
    <motion.div
      className="ps"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className="ph">
        <h3>{item.title}</h3>
        <button type="button" data-d="-1" aria-label="Scroll left" onClick={() => scrollStep(-1)}>
          &larr;
        </button>
        <button type="button" data-d="1" aria-label="Scroll right" onClick={() => scrollStep(1)}>
          &rarr;
        </button>
      </div>
      <div
        ref={vpRef}
        className="vp"
        tabIndex={0}
        aria-label={item.title}
        onScroll={updateBar}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && vpRef.current) {
            dragStart.current = [e.clientX, vpRef.current.scrollLeft];
            e.currentTarget.setPointerCapture(e.pointerId);
          }
        }}
        onPointerMove={(e) => {
          if (dragStart.current && vpRef.current) {
            vpRef.current.scrollLeft = dragStart.current[1] - (e.clientX - dragStart.current[0]);
          }
        }}
        onPointerUp={() => {
          dragStart.current = null;
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        <img
          src={`assets/images/${item.id}_p.webp`}
          width={3015}
          height={754}
          alt={`${item.title}, ${item.desc.en}`}
          draggable={false}
          loading="lazy"
          decoding="async"
          onLoad={updateBar}
        />
      </div>
      <div className="br">
        <b ref={barRef} />
      </div>
    </motion.div>
  );
}

function FloatingPost({
  item,
  index,
  accountKey,
  getNextZ,
  onOpen,
}: {
  item: FeedItem;
  index: number;
  accountKey: string;
  getNextZ: () => number;
  onOpen: (slideIndex: number) => void;
}) {
  const [slide, setSlide] = useState(0);
  const [flipClass, setFlipClass] = useState<'im' | 'im fo' | 'im fi' | 'im bk'>('im');
  const busy = useRef(false);
  const pos = useRef({ x: 0, y: 0 });
  const dragInfo = useRef<[number, number, number, number] | null>(null);
  const moved = useRef(false);
  const elRef = useRef<HTMLDivElement>(null);

  const slideCount = typeof item.meta === 'number' ? item.meta : 0;
  const isReel = typeof item.meta === 'string' && item.meta.length > 0;
  const pan = isPanoramic(item);
  const isWide = /^(b[1-4]|m1|h4)/.test(item.id) || pan;

  const flip = (dir: number) => {
    if (busy.current || slideCount <= 0) return;
    busy.current = true;
    const next = (slide + dir + slideCount) % slideCount;
    const preload = new Image();
    preload.src = feedPic(item.id, next);
    setFlipClass('im fo');
    setTimeout(() => {
      setSlide(next);
      setFlipClass('im fi');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setFlipClass('im bk');
          setTimeout(() => {
            busy.current = false;
          }, 200);
        });
      });
    }, 170);
  };

  const rot = slideCount > 0 && accountKey ? 0 : ROTATIONS[index % 7];

  return (
    <div
      ref={elRef}
      className={`fl${isWide ? ' w' : ''}${pan ? ' pw' : ''}${slideCount > 0 ? ' cv' : ''}${isReel ? ' rl' : ''}`}
      style={
        {
          '--r': `${rot}deg`,
          '--t': `${2.6 + (index % 5) * 0.5}s`,
          '--dl': `-${index * 0.7}s`,
        } as React.CSSProperties
      }
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('.pg')) return;
        dragInfo.current = [e.clientX - pos.current.x, e.clientY - pos.current.y, e.clientX, e.clientY];
        moved.current = false;
        elRef.current?.style.setProperty('--z', String(getNextZ()));
      }}
      onPointerMove={(e) => {
        if (!dragInfo.current || !elRef.current) return;
        if (!moved.current && Math.hypot(e.clientX - dragInfo.current[2], e.clientY - dragInfo.current[3]) > 6) {
          moved.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        if (moved.current) {
          pos.current.x = e.clientX - dragInfo.current[0];
          pos.current.y = e.clientY - dragInfo.current[1];
          elRef.current.style.setProperty('--x', `${pos.current.x}px`);
          elRef.current.style.setProperty('--y', `${pos.current.y}px`);
        }
      }}
      onPointerUp={() => {
        dragInfo.current = null;
      }}
      onPointerCancel={() => {
        dragInfo.current = null;
      }}
      onClick={(e) => {
        if (moved.current) {
          moved.current = false;
          return;
        }
        const pgBtn = (e.target as HTMLElement).closest('.pg button') as HTMLElement | null;
        if (pgBtn) {
          flip(Number(pgBtn.dataset.d));
          return;
        }
        if ((e.target as HTMLElement).closest('.im')) {
          onOpen(slide);
        }
      }}
    >
      <i>
        <button type="button" className={flipClass} aria-label={`${item.title}, ${item.desc.en}`}>
          <img
            src={pan ? `assets/images/${item.id}_p.webp` : feedPic(item.id, slide)}
            alt=""
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        </button>
        {item.views && (
          <em className="vb">
            <Bi en={`${item.views} views`} id={`${rb(item.views)} tayangan`} />
          </em>
        )}
        {slideCount > 0 && (
          <span className="pg">
            <button type="button" data-d="-1" aria-label="Previous slide">
              &larr;
            </button>
            <span>
              {slide + 1} / {slideCount}
            </span>
            <button type="button" data-d="1" aria-label="Next slide">
              &rarr;
            </button>
          </span>
        )}
      </i>
    </div>
  );
}

export default function PortfolioApp() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [accountKey, setAccountKey] = useState('');
  const [reelIndex, setReelIndex] = useState(0);
  const [resultTab, setResultTab] = useState<'ig' | 'tt'>('ig');
  const [expCategory, setExpCategory] = useState<'' | 'c' | 'r' | 'a' | 's' | 't' | 'o'>('');
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const [modal, setModal] = useState<ModalState>(null);
  const [slideText, setSlideText] = useState('');

  const zCounter = useRef(2);
  const nameRef = useRef<HTMLSpanElement>(null);
  const namePos = useRef({ x: 0, y: 0 });
  const nameStart = useRef<[number, number] | null>(null);
  const dlgRef = useRef<HTMLDialogElement>(null);
  const dsRef = useRef<HTMLDivElement>(null);
  const dsDragStart = useRef<[number, number] | null>(null);

  const toggleLang = () => {
    const root = document.documentElement;
    const next: Lang = root.dataset.l === 'en' ? 'id' : 'en';
    root.dataset.l = root.lang = next;
    try {
      localStorage.setItem('monic-lang', next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const nm = nameRef.current;
    if (!nm) return;
    const ro = new ResizeObserver(() => nm.style.setProperty('--h', `${nm.clientHeight - 8}px`));
    ro.observe(nm);
    return () => ro.disconnect();
  }, []);

  const currentAccount = useMemo(
    () => ACCOUNTS.find((a) => a.key === accountKey) ?? ACCOUNTS[0],
    [accountKey]
  );

  const visibleFeeds = useMemo(
    () => (accountKey ? FEEDS.filter((f) => f.account === accountKey) : FEEDS.slice(0, 17)),
    [accountKey]
  );

  const visibleExperiences = useMemo(
    () => EXPERIENCES.filter((x) => !expCategory || x.category === expCategory),
    [expCategory]
  );

  // Sync dialog open/close + initial scroll position
  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (modal) {
      if (!dlg.open) dlg.showModal();
      const ds = dsRef.current;
      if (modal.kind === 'feed') {
        const g = modal.items[modal.index];
        const m = typeof g.meta === 'number' ? g.meta : 0;
        const pan = isPanoramic(g);
        if (ds) {
          requestAnimationFrame(() => {
            const targetSlide = modal.initialSlide ?? 0;
            ds.scrollLeft = targetSlide * ds.clientWidth;
            setSlideText(pan ? '' : m ? `${targetSlide + 1} / ${m}` : '');
          });
        }
      } else {
        setSlideText('');
      }
    } else if (dlg.open) {
      dlg.close();
    }
  }, [modal]);

  const stepModal = useCallback(
    (dir: number) => {
      setModal((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          index: (prev.index + dir + prev.items.length) % prev.items.length,
          initialSlide: 0,
        };
      });
    },
    []
  );

  const stepCarousel = useCallback((dir: number) => {
    const ds = dsRef.current;
    if (!ds) return;
    if (ds.className) {
      ds.scrollBy({ left: dir * ds.clientHeight * 0.8, behavior: 'smooth' });
      return;
    }
    const total = ds.children.length;
    if (!total) return;
    const curSlide = Math.round(ds.scrollLeft / ds.clientWidth);
    ds.scrollTo({ left: ((curSlide + dir + total) % total) * ds.clientWidth, behavior: 'smooth' });
  }, []);

  const currentReel = REELS[reelIndex];
  const activeResult = RESULTS[resultTab];
  const maxBar = activeResult.bars[0].val;

  const copyEmail = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText('arindramonic@gmail.com');
    } catch {
      ok = false;
    }
    setCopied(ok ? 'ok' : 'fail');
    setTimeout(() => setCopied('idle'), 1800);
  };

  // Modal derived values
  const modalFeed = modal?.kind === 'feed' ? modal.items[modal.index] : null;
  const modalCert = modal?.kind === 'cert' ? modal.items[modal.index] : null;
  const modalSlides = modalFeed && typeof modalFeed.meta === 'number' ? modalFeed.meta : 0;
  const modalPan = modalFeed ? isPanoramic(modalFeed) : false;
  const modalReelId =
    modalFeed && typeof modalFeed.meta === 'string' && modalFeed.meta ? modalFeed.meta : null;

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <nav>
        <b>Monic</b>
        <a href="#about">
          <Bi en="About" id="Tentang" />
        </a>
        <a href="#work">
          <Bi en="Work" id="Karya" />
        </a>
        <a href="#reels">Reels</a>
        <a href="#speaker">
          <Bi en="Speaker" id="Pemateri" />
        </a>
        <a href="#results">
          <Bi en="Results" id="Hasil" />
        </a>
        <a href="#experience">
          <Bi en="Experience" id="Pengalaman" />
        </a>
        <a href="#contact">
          <Bi en="Contact" id="Kontak" />
        </a>
        <button id="lang" type="button" onClick={toggleLang}>
          <Bi en="Bahasa Indonesia" id="English" />
        </button>
      </nav>

      <header id="hero" className="band pinkbg" style={PINK_BG_STYLE}>
        <DraggableSticker
          className="stick"
          src="assets/images/star.webp"
          style={{ width: 'clamp(84px,15vw,190px)', right: '2%', top: '3%' }}
        />
        <DraggableSticker
          className="stick"
          src="assets/images/paper.webp"
          style={{ width: 'clamp(110px,20vw,270px)', right: '3%', bottom: '-3%' }}
        />
        <div className="in">
          <motion.div
            className="me"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          >
            <img
              src="assets/images/monic.webp"
              alt="Monic in a white coat and cream hijab, hands on hips"
              fetchPriority="high"
            />
          </motion.div>
          <div className="say">
            <motion.div
              className="hi"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <span>Hi, I&apos;m</span>
              <span
                id="name"
                ref={nameRef}
                onPointerDown={(e) => {
                  nameStart.current = [e.clientX - namePos.current.x, e.clientY - namePos.current.y];
                  e.currentTarget.setPointerCapture(e.pointerId);
                  e.preventDefault();
                }}
                onPointerMove={(e) => {
                  if (!nameStart.current || !nameRef.current) return;
                  namePos.current.x = e.clientX - nameStart.current[0];
                  namePos.current.y = e.clientY - nameStart.current[1];
                  nameRef.current.style.transform = `translate(${namePos.current.x}px,${namePos.current.y}px)`;
                }}
                onPointerUp={() => {
                  nameStart.current = null;
                }}
                onPointerCancel={() => {
                  nameStart.current = null;
                }}
              >
                Monic
              </span>
            </motion.div>
            <motion.h1
              aria-label="Portfolio"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
            >
              <i>P</i>ortfolio
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.16 }}
            >
              <Bi
                en="Physics student at ITS Surabaya, content creator, and speaker."
                id="Mahasiswa Fisika ITS Surabaya, content creator, dan pemateri."
              />
            </motion.p>
            <motion.div
              className="row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.24 }}
            >
              <a className="btn" href="#work">
                <Bi en="See my work" id="Lihat karyaku" />
              </a>
              <a className="btn fill" href="#contact">
                <Bi en="Work with me" id="Kerja bareng" />
              </a>
            </motion.div>
            <motion.div
              className="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <Bi
                en="Psst, my name and the paper cutouts can be dragged."
                id="Psst, namaku dan potongan kertasnya bisa digeser."
              />
            </motion.div>
          </div>
        </div>
      </header>

      <section id="about" className="band">
        <img
          className="deco"
          src="assets/images/sun.webp"
          alt=""
          style={{ width: '20vw', maxWidth: 240, right: '-3%', top: '-6%' }}
          loading="lazy"
        />
        <img
          className="deco"
          src="assets/images/zig.webp"
          alt=""
          style={{ width: '24vw', maxWidth: 300, right: '-2%', bottom: '-4%' }}
          loading="lazy"
        />
        <div className="in ab">
          <motion.div className="txt" {...REVEAL}>
            <h2>
              <span lang="en">
                Get <i>to</i>know me
              </span>
              <span lang="id">
                Kenalan <i>yuk</i>
              </span>
            </h2>
            <p>
              <Bi
                en="I'm Monic Arindra Darmayanti, a third-year Physics student at Institut Teknologi Sepuluh Nopember (ITS). I study physics, and I make feeds, reels and TikToks about campus life."
                id="Aku Monic Arindra Darmayanti, mahasiswa Fisika tahun ketiga di Institut Teknologi Sepuluh Nopember (ITS). Aku belajar fisika sambil bikin feed, reels, dan TikTok seputar kehidupan kampus."
              />
            </p>
            <p>
              <Bi
                en="I also teach, host events and speak to students about leadership, wellbeing and getting into university."
                id="Aku juga mengajar, jadi MC, dan berbagi ke pelajar soal kepemimpinan, kesejahteraan akademik, dan masuk kampus."
              />
            </p>
            <div className="sk">
              <div>
                <b>
                  <Bi en="Design and video" id="Desain dan video" />
                </b>
                <span>Figma, Canva, CapCut, VN</span>
              </div>
              <div>
                <b>
                  <Bi en="Technical" id="Teknis" />
                </b>
                <span>Python, MATLAB, LaTeX, Google Colab, Excel</span>
              </div>
              <div>
                <b>
                  <Bi en="Languages" id="Bahasa" />
                </b>
                <span>
                  <Bi
                    en="Indonesian (native), English (intermediate)"
                    id="Indonesia (penutur asli), Inggris (menengah)"
                  />
                </span>
              </div>
              <div>
                <b>
                  <Bi en="Education" id="Pendidikan" />
                </b>
                <span>
                  <Bi
                    en="B.Sc. Physics, ITS, 2024 to 2028 (expected). MAN 2 Kota Probolinggo, accelerated science program, 2022 to 2024."
                    id="S1 Fisika ITS, 2024 sampai 2028 (perkiraan lulus). MAN 2 Kota Probolinggo, program akselerasi MIPA, 2022 sampai 2024."
                  />
                </span>
              </div>
            </div>
          </motion.div>
          <motion.figure
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <img
              src="assets/images/its.webp"
              alt="Monic smiling in the blue ITS jacket"
              loading="lazy"
              decoding="async"
            />
          </motion.figure>
        </div>
      </section>

      <section id="brands" className="band">
        <div className="in">
          <motion.h2 {...REVEAL}>
            <span lang="en">
              Brands <i>I’ve</i> worked with
            </span>
            <span lang="id">
              Brand <i>yang</i> pernah kerja bareng
            </span>
          </motion.h2>
          <div id="br">
            {BRANDS.map((b, n) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, ease: EASE, delay: (n % 6) * 0.04 }}
              >
                <span className="lg">
                  <img
                    src={`assets/images/n${n + 1}.webp`}
                    alt={`${b.name} logo`}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <b>{b.name}</b>
                <small>
                  <Bi {...b.role} />
                </small>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="band pinkbg" style={PINK_BG_STYLE}>
        <div className="in">
          <motion.div {...REVEAL}>
            <h2>
              <span lang="en">
                Feeds <i>by</i> account
              </span>
              <span lang="id">
                Feed <i>per</i> akun
              </span>
            </h2>
            <p style={{ marginTop: 12 }}>
              <Bi
                en="Pick an account, then drag the posts around. Carousels flip with the arrows, and tapping any post opens it large."
                id="Pilih akunnya, lalu geser postingannya. Carousel bisa dibalik lewat panahnya, dan semua post bisa diketuk untuk dibuka besar."
              />
            </p>
          </motion.div>

          <div id="gf">
            {ACCOUNTS.map((a) => (
              <button
                key={a.key || 'all'}
                type="button"
                data-k={a.key}
                aria-pressed={accountKey === a.key}
                onClick={() => setAccountKey(a.key)}
              >
                <Bi {...a.tab} />
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              id="acc"
              key={currentAccount.key || 'all'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE }}
            >
              <div>
                <h3>
                  <Bi {...currentAccount.heading} />
                </h3>
                <Bi {...currentAccount.description} />
              </div>
              {currentAccount.link && (
                <a
                  target="_blank"
                  rel="noopener"
                  href={
                    currentAccount.link.startsWith('http')
                      ? currentAccount.link
                      : `https://www.instagram.com/${currentAccount.link}/`
                  }
                >
                  {currentAccount.link.startsWith('http') ? (
                    <Bi en="Get the templates on lynk.id" id="Beli templatenya di lynk.id" />
                  ) : (
                    <Bi en="Open on Instagram" id="Buka di Instagram" />
                  )}
                </a>
              )}
            </motion.div>
          </AnimatePresence>

          <div
            id="wall"
            className={accountKey === 'l' ? 'strips' : accountKey && accountKey !== 'b' ? 'few' : ''}
          >
            {accountKey === 'l'
              ? visibleFeeds.map((g) => <PanoramicStrip key={g.id} item={g} />)
              : visibleFeeds.map((g, n) => (
                  <FloatingPost
                    key={`${accountKey}-${g.id}`}
                    item={g}
                    index={n}
                    accountKey={accountKey}
                    getNextZ={() => zCounter.current++}
                    onOpen={(slideIdx) =>
                      setModal({ kind: 'feed', items: visibleFeeds, index: n, initialSlide: slideIdx })
                    }
                  />
                ))}
          </div>
        </div>
      </section>

      <dialog
        id="dlg"
        ref={dlgRef}
        aria-labelledby="dt"
        onClick={(e) => {
          if (e.target === dlgRef.current) setModal(null);
        }}
        onCancel={(e) => {
          e.preventDefault();
          setModal(null);
        }}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
          if (d) {
            e.preventDefault();
            if (modalFeed && (modalSlides > 0 || modalPan)) {
              stepCarousel(d);
            } else {
              stepModal(d);
            }
          }
        }}
      >
        <div className={`dl${modalPan ? ' wide' : ''}`}>
          <div>
            <img
              id="di"
              hidden={Boolean(modalFeed && (modalSlides > 0 || modalPan))}
              src={
                modalCert
                  ? `assets/images/${modalCert.img}.webp`
                  : modalFeed && !modalSlides && !modalPan
                    ? `assets/images/${modalFeed.id}.webp`
                    : undefined
              }
              alt={
                modalCert
                  ? `${modalCert.title}, ${modalCert.org.en}`
                  : modalFeed
                    ? `${modalFeed.title}, ${modalFeed.desc.en}`
                    : ''
              }
            />
            <div
              id="ds"
              ref={dsRef}
              className={modalPan ? 'pan' : ''}
              hidden={!modalFeed || (!modalSlides && !modalPan)}
              tabIndex={0}
              aria-label="Carousel"
              onScroll={() => {
                const ds = dsRef.current;
                if (!ds) return;
                if (modalPan) {
                  setSlideText('');
                } else if (modalSlides > 0) {
                  const s = Math.round(ds.scrollLeft / ds.clientWidth);
                  setSlideText(`${s + 1} / ${modalSlides}`);
                }
              }}
              onPointerDown={(e) => {
                if (modalPan && e.pointerType === 'mouse' && dsRef.current) {
                  dsDragStart.current = [e.clientX, dsRef.current.scrollLeft];
                  e.currentTarget.setPointerCapture(e.pointerId);
                }
              }}
              onPointerMove={(e) => {
                if (modalPan && dsDragStart.current && dsRef.current) {
                  dsRef.current.scrollLeft = dsDragStart.current[1] - (e.clientX - dsDragStart.current[0]);
                }
              }}
              onPointerUp={() => {
                dsDragStart.current = null;
              }}
              onPointerCancel={() => {
                dsDragStart.current = null;
              }}
            >
              {modalFeed && modalPan && (
                <img
                  src={`assets/images/${modalFeed.id}_p.webp`}
                  alt={modalFeed.title}
                  draggable={false}
                />
              )}
              {modalFeed &&
                !modalPan &&
                modalSlides > 0 &&
                Array.from({ length: modalSlides }, (_, k) => (
                  <img
                    key={`${modalFeed.id}-${k}`}
                    src={feedPic(modalFeed.id, k)}
                    alt={`${modalFeed.title}, slide ${k + 1}`}
                  />
                ))}
            </div>
          </div>
          <div>
            <h3 id="dt">{modalCert ? modalCert.title : modalFeed?.title}</h3>
            <p id="dp">
              {modalCert && <Bi {...modalCert.org} />}
              {modalFeed && <Bi {...modalFeed.desc} />}
            </p>
            <div id="dd" hidden={!modalFeed || (!modalSlides && !modalPan)}>
              <button type="button" id="sp" aria-label="Previous slide" onClick={() => stepCarousel(-1)}>
                &larr;
              </button>
              <span id="sn">{slideText}</span>
              <button type="button" id="sx" aria-label="Next slide" onClick={() => stepCarousel(1)}>
                &rarr;
              </button>
            </div>
            <div className="row">
              <a
                className="btn fill"
                id="dw"
                target="_blank"
                rel="noopener"
                hidden={!modalReelId}
                href={modalReelId ? `https://www.instagram.com/reel/${modalReelId}/` : '#'}
              >
                <Bi en="Watch on Instagram" id="Tonton di Instagram" />
              </a>
              <button type="button" className="btn fill" id="dn" onClick={() => stepModal(1)}>
                <Bi en="Next post" id="Karya lain" />
              </button>
              <button type="button" className="btn" id="dc" onClick={() => setModal(null)}>
                <Bi en="Close" id="Tutup" />
              </button>
            </div>
          </div>
        </div>
      </dialog>

      <section id="reels" className="band">
        <div className="in">
          <motion.h2 {...REVEAL}>
            <span lang="en">
              Reels <i>I</i> edited
            </span>
            <span lang="id">
              Reels <i>editan</i>ku
            </span>
          </motion.h2>
          <div className="stage">
            <div className="scr" id="scr">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReel.cover}
                  style={{ width: '100%', height: '100%' }}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {currentReel.video ? (
                    <video
                      src={currentReel.video}
                      poster={`assets/images/${currentReel.cover}.webp`}
                      controls
                      playsInline
                    />
                  ) : (
                    <img
                      src={`assets/images/${currentReel.cover}.webp`}
                      alt={currentReel.title}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  id="st"
                  aria-live="polite"
                  key={currentReel.igId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="vw">
                    {currentReel.isBest ? (
                      <Bi en="My best edit" id="Editan terbaikku" />
                    ) : currentReel.views ? (
                      <Bi en={`${currentReel.views} views`} id={`${rb(currentReel.views)} tayangan`} />
                    ) : (
                      <Bi en="Event reel" id="Reels acara" />
                    )}
                  </div>
                  <h3>{currentReel.title}</h3>
                  {currentReel.isBest && (
                    <p className="bn">
                      <Bi
                        en="The reel I put the most work into. The rest are daily content that people happened to love."
                        id="Reels yang ngeditnya paling niat. Sisanya konten harian yang alhamdulillah rame."
                      />
                    </p>
                  )}
                  <a
                    className="btn fill"
                    target="_blank"
                    rel="noopener"
                    href={`https://www.instagram.com/reel/${currentReel.igId}/`}
                  >
                    <Bi en="Watch on Instagram" id="Tonton di Instagram" />
                  </a>
                </motion.div>
              </AnimatePresence>
              <div id="th">
                {REELS.map((v, n) => (
                  <button
                    key={v.igId}
                    type="button"
                    data-n={n}
                    aria-label={v.title}
                    aria-pressed={reelIndex === n}
                    onClick={() => setReelIndex(n)}
                  >
                    <img src={`assets/images/${v.cover}.webp`} alt="" loading="lazy" decoding="async" />
                    <b>
                      {v.isBest ? (
                        <Bi en="My best edit" id="Editan terbaikku" />
                      ) : v.views ? (
                        <Bi en={v.views} id={rb(v.views)} />
                      ) : null}
                    </b>
                  </button>
                ))}
              </div>
              <p className="nt">
                <Bi
                  en="Instagram view counts, checked 30 December 2026."
                  id="Jumlah tayangan Instagram, dicek 30 Desember 2026."
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="band" style={{ background: 'var(--blush)' }}>
        <div className="in">
          <motion.h2 {...REVEAL}>
            <i>
              <Bi en="Daily" id="Konten" />
            </i>{' '}
            <Bi en="content, in numbers" id="harian dalam angka" />
          </motion.h2>
          <div className="tabs" id="rf">
            <button
              type="button"
              data-k="ig"
              aria-pressed={resultTab === 'ig'}
              onClick={() => setResultTab('ig')}
            >
              Instagram
            </button>
            <button
              type="button"
              data-k="tt"
              aria-pressed={resultTab === 'tt'}
              onClick={() => setResultTab('tt')}
            >
              TikTok
            </button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              id="res"
              key={resultTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <div>
                <div className="big">
                  <Bi {...activeResult.big} />
                </div>
                <p>
                  <Bi {...activeResult.cap} />
                </p>
                <div className="nums">
                  {activeResult.stats.map((s) => (
                    <div key={s.label.en}>
                      <b>
                        <Bi
                          en={s.val}
                          id={s.val.replace('K', ' rb').replace(/[.,]/g, (c) => (c === ',' ? '.' : ','))}
                        />
                      </b>
                      <Bi {...s.label} />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={{ marginBottom: 20 }}>
                  <Bi {...activeResult.heading} />
                </h3>
                {activeResult.bars.map((a, idx) => (
                  <div className="bar" key={a.title}>
                    <div>
                      <span>{a.title}</span>
                      <b>
                        <Bi en={`${a.val}K`} id={`${String(a.val).replace('.', ',')} rb`} />
                      </b>
                    </div>
                    <motion.i
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(a.val / maxBar) * 100}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
                    />
                    {a.repostedBy && (
                      <small>
                        <Bi en="Reposted by" id="Diposting ulang" /> {a.repostedBy}
                      </small>
                    )}
                  </div>
                ))}
                <p className="nt">
                  <Bi {...activeResult.footnote} />
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="speaker" className="band" style={{ background: '#ffd3e6' }}>
        <div className="in">
          <motion.div {...REVEAL}>
            <h2>
              <span lang="en">
                On <i>the</i> stage
              </span>
              <span lang="id">
                Jadi <i>pemateri</i>
              </span>
            </h2>
            <p style={{ marginTop: 12, maxWidth: '60ch' }}>
              <Bi
                en="Student ambassadors, media classes and career talks: five sessions between August and November 2026."
                id="Student ambassador, kelas media, sampai pengembangan diri: lima sesi dari Agustus sampai November 2026."
              />
            </p>
          </motion.div>
          <div id="ce">
            {CERTIFICATES.map((c, n) => (
              <motion.button
                key={c.img}
                type="button"
                data-n={n}
                style={{ '--r': `${[-1.5, 1.2, -1, 1.4, -1.2][n]}deg` } as React.CSSProperties}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: EASE, delay: n * 0.06 }}
                onClick={() => setModal({ kind: 'cert', items: CERTIFICATES, index: n })}
              >
                <img src={`assets/images/${c.img}.webp`} alt="" loading="lazy" decoding="async" />
                <time>
                  <Bi {...c.date} />
                </time>
                <b>{c.title}</b>
                <span>
                  <Bi {...c.org} />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="band">
        <div className="in">
          <motion.h2 {...REVEAL}>
            <span lang="en">
              Experience <i>and</i> awards
            </span>
            <span lang="id">
              Pengalaman <i>dan</i> prestasi
            </span>
          </motion.h2>
          <div className="tabs" id="ef">
            {EXPERIENCE_TABS.map((tab) => (
              <button
                key={tab.key || 'all'}
                type="button"
                data-k={tab.key}
                aria-pressed={expCategory === tab.key}
                onClick={() => setExpCategory(tab.key)}
              >
                <Bi {...tab.label} />
              </button>
            ))}
          </div>
          <div id="exp">
            {visibleExperiences.map((x, idx) => (
              <motion.div
                className="x"
                key={`${x.category}-${x.title.en}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE, delay: Math.min(idx * 0.02, 0.25) }}
              >
                <time>
                  {typeof x.period === 'string' ? x.period : <Bi {...x.period} />}
                  {x.ongoing && <Bi en="now" id="kini" />}
                </time>
                <div>
                  <b>
                    <Bi {...x.title} />
                  </b>
                  <span className="o">
                    {typeof x.org === 'string' ? x.org : <Bi {...x.org} />}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="research" className="band" style={{ background: 'var(--ink)', color: '#fff' }}>
        <motion.div className="in bl" {...REVEAL}>
          <h2 style={{ color: '#ffb3d6' }}>
            <Bi en="The physics side" id="Sisi fisikanya" />
          </h2>
          <div>
            <p>
              <span lang="en">
                <b>Research intern at the National Research and Innovation Agency (BRIN), 2026 to present.</b> The project is still at an early stage. I&apos;m learning how quantum optimization can be applied to stock portfolios, with semiconductor stocks as the case study.
              </span>
              <span lang="id">
                <b>Peneliti magang di Badan Riset dan Inovasi Nasional (BRIN), 2026 sampai sekarang.</b> Proyeknya masih tahap awal. Aku sedang belajar bagaimana optimasi kuantum bisa dipakai untuk portofolio saham, dengan studi kasus saham semikonduktor.
              </span>
            </p>
            <p>
              <Bi
                en="I work in Python and Google Colab. I'd like to continue to a PhD where quantum computing, computational physics and finance meet."
                id="Aku mengerjakannya dengan Python dan Google Colab. Aku ingin lanjut S3 di titik temu komputasi kuantum, fisika komputasi, dan keuangan."
              />
            </p>
          </div>
        </motion.div>
      </section>

      <section id="contact" className="band pinkbg" style={PINK_BG_STYLE}>
        <img
          className="deco"
          src="assets/images/star.webp"
          alt=""
          style={{ width: '22vw', maxWidth: 250, left: '-4%', bottom: '-12%' }}
          loading="lazy"
        />
        <motion.div className="in" {...REVEAL}>
          <h2>Grow with me.</h2>
          <p>
            <Bi en="Let's improve your processes together." id="Yuk, berkembang bareng." />
          </p>
          <a className="mail" href="mailto:arindramonic@gmail.com">
            arindramonic@gmail.com
          </a>
          <div className="row" style={{ marginTop: 26 }}>
            <button type="button" className="btn fill" id="cp" onClick={copyEmail}>
              {copied === 'ok' ? (
                <Bi en="Copied" id="Tersalin" />
              ) : copied === 'fail' ? (
                <Bi en="Select the address above" id="Pilih alamat di atas" />
              ) : (
                <Bi en="Copy email" id="Salin email" />
              )}
            </button>
            <a className="btn" target="_blank" rel="noopener" href="https://www.instagram.com/monicarindra_/">
              Instagram
            </a>
            <a className="btn" target="_blank" rel="noopener" href="https://www.tiktok.com/@namakumonic">
              TikTok
            </a>
            <a className="btn" target="_blank" rel="noopener" href="https://www.linkedin.com/in/monicarindra">
              LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      <footer>Monic Arindra Darmayanti, Surabaya, Indonesia</footer>
    </>
  );
}
