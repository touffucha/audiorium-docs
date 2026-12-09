import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import MDXComponents from '@theme-original/MDXComponents';

const CaptureScale = 1.5;
const FullHash = '#full';

const pageScaleWidth = (image) => Math.round(image.naturalWidth / CaptureScale);

// <Figure> の中では、画像の段落を figure で包まず、画像だけを出す（図の外枠は <Figure> が持つ）
const InFigure = createContext(false);

// 押して開く拡大表示。中身は画像 1 枚のほか、番号の枠を重ねた図や切り出した図も渡せる
function Lightbox({ label, onClose, children }) {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      {children}
    </div>,
    document.body,
  );
}

// 画像の URL の末尾に #full を付けると、撮影の倍率で縮めず本文の幅いっぱいに出す。
// 題（"…"）は図の説明として画像の下に出す。前の書き方の題 "full" も幅いっぱいとして読む
function imageOptions({ src = '', title }) {
  const hashFull = typeof src === 'string' && src.endsWith(FullHash);
  const titleFull = title === 'full';
  return {
    src: hashFull ? src.slice(0, -FullHash.length) : src,
    full: hashFull || titleFull,
    caption: titleFull ? undefined : title,
  };
}

function ZoomableImage(props) {
  const { src, full } = imageOptions(props);
  const { title, ...rest } = props;
  const ref = useRef(null);
  const [width, setWidth] = useState(undefined);
  const [zoomedWidth, setZoomedWidth] = useState(0);
  const measure = () => {
    const image = ref.current;
    if (!image || !image.naturalWidth) return;
    setWidth(pageScaleWidth(image));
  };
  useEffect(() => {
    if (!full && ref.current?.complete) measure();
  }, [src]);
  const zoom = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (ref.current.naturalWidth) setZoomedWidth(ref.current.naturalWidth);
  };
  return (
    <>
      <a href={src} onClick={zoom} className={full ? 'zoomable-image zoomable-image--full plate' : 'zoomable-image plate'}>
        <img {...rest} src={src} ref={ref} loading="lazy" onLoad={full ? undefined : measure} style={!full && width ? { width } : undefined} />
      </a>
      {zoomedWidth > 0 && (
        <Lightbox label={props.alt} onClose={() => setZoomedWidth(0)}>
          <img src={src} alt={props.alt} style={{ width: zoomedWidth }} />
        </Lightbox>
      )}
    </>
  );
}

const meaningful = (children) =>
  React.Children.toArray(children).filter((child) => !(typeof child === 'string' && child.trim() === ''));

// 段落の中身が画像 1 枚だけかを見る（Markdown の ![…](…) は、画像 1 枚の段落になる）
function soleImage(children) {
  const items = meaningful(children);
  if (items.length !== 1) return null;
  const [item] = items;
  return React.isValidElement(item) && item.type === ZoomableImage ? item : null;
}

// 画像だけの段落は、図（figure）にする。題があれば画像の直下に説明（figcaption）として出す
function Paragraph(props) {
  const inFigure = useContext(InFigure);
  const image = soleImage(props.children);
  if (!image) return <p {...props} />;
  if (inFigure) return image;
  const { caption } = imageOptions(image.props);
  return (
    <figure className="figure">
      {image}
      {caption && <figcaption className="figure__caption">{caption}</figcaption>}
    </figure>
  );
}

// 説明にリンクや複数の文を入れたい図：<Figure label="…" note="…"> の中に、画像の段落と説明の段落を書く
function Figure({ label, note, className, children }) {
  const items = meaningful(children);
  const isImageBlock = (item) => React.isValidElement(item) && soleImage(item.props?.children);
  const images = items.filter(isImageBlock);
  const caption = items.filter((item) => !isImageBlock(item));
  return (
    <InFigure.Provider value>
      <figure className={className ? `figure ${className}` : 'figure'}>
        {label && (
          <div className="figure__label">
            <span className="figure__label-name">{label}</span>
            {note && <span className="figure__label-note">{note}</span>}
          </div>
        )}
        {images}
        {caption.length > 0 && <figcaption className="figure__caption">{caption}</figcaption>}
      </figure>
    </InFigure.Provider>
  );
}

// 表は横に収まらないとき、表だけを横に送る（ページ全体を横にはみ出させない）
function Table(props) {
  return (
    <div className="table-scroll">
      <table {...props} />
    </div>
  );
}

// ── 画面を指して説明する図 ──────────────────────────────
// 中に Markdown の画像を 1 枚書く（![…](…) は、ビルドで画像の有無と大きさが確かめられる）。
// 座標はどれも、撮影した画像の px で [左, 上, 幅, 高さ] と書く。画像の上では % に直すので、図と一緒に縮む

// 子の中から Markdown の画像を探す（画像だけの段落は p の中に img がある）
function findImage(children) {
  for (const child of React.Children.toArray(children)) {
    if (!React.isValidElement(child)) continue;
    if (child.type === ZoomableImage) return child.props;
    const found = findImage(child.props?.children);
    if (found) return found;
  }
  return null;
}

function findSpots(children) {
  return React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement(child)) return [];
    if (child.type === Spot) return [child];
    return findSpots(child.props?.children);
  });
}

const percentOf = (value, total) => `${(value / total) * 100}%`;

// 図の外枠と、押して拡大する動き。幅は撮影の倍率で縮めた大きさを上限に、本文の幅に合わせて縮む
function SizedPlate({ href, label, caption, naturalWidth, className, children }) {
  const [zoomed, setZoomed] = useState(false);
  const zoom = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setZoomed(true);
  };
  return (
    <figure className={className ? `figure ${className}` : 'figure'}>
      <a
        href={href}
        onClick={zoom}
        className="zoomable-image zoomable-image--sized plate"
        style={{ '--image-width': `${naturalWidth / CaptureScale}px` }}
      >
        {children}
      </a>
      {caption && <figcaption className="figure__caption">{caption}</figcaption>}
      {zoomed && (
        <Lightbox label={label} onClose={() => setZoomed(false)}>
          <span className="lightbox__frame" style={{ width: naturalWidth }}>
            {children}
          </span>
        </Lightbox>
      )}
    </figure>
  );
}

const ImageSize = createContext(null);

// 画面全体の図に、区画の枠と番号を重ねる。番号は、図の後に続く見出し（.spot-guide の h3）の番号と同じ順に付ける
//   <AnnotatedImage>
//   ![…](/img/console/sound.webp)
//   <Spot n={1} box={[62, 172, 1876, 270]} />
//   </AnnotatedImage>
function AnnotatedImage({ children }) {
  const image = findImage(children);
  if (!image) return null;
  const width = Number(image.width);
  const height = Number(image.height);
  if (!width || !height) return null;
  return (
    <SizedPlate href={image.src} label={image.alt} caption={image.title} naturalWidth={width}>
      <ImageSize.Provider value={{ width, height }}>
        <span className="annotated-image">
          <img src={image.src} alt={image.alt} width={width} height={height} loading="lazy" />
          {findSpots(children)}
        </span>
      </ImageSize.Provider>
    </SizedPlate>
  );
}

function Spot({ n, box }) {
  const size = useContext(ImageSize);
  if (!size) return null;
  const [x, y, w, h] = box;
  return (
    <span
      className="annotated-image__spot"
      style={{
        left: percentOf(x, size.width),
        top: percentOf(y, size.height),
        width: percentOf(w, size.width),
        height: percentOf(h, size.height),
      }}
    >
      <span className="annotated-image__number">{n}</span>
    </span>
  );
}

// 画像の一部だけを、撮影の倍率のまま切り出して見せる。新しい画像のファイルは作らない
//   <CropImage crop={[0, 416, 780, 130]}>
//   ![…](/img/setup/sound-mode.png)
//   </CropImage>
function CropImage({ crop, children }) {
  const image = findImage(children);
  if (!image) return null;
  const width = Number(image.width);
  const height = Number(image.height);
  if (!width || !height) return null;
  const [x, y, w, h] = crop;
  return (
    <SizedPlate href={image.src} label={image.alt} caption={image.title} naturalWidth={w} className="figure--crop">
      <span className="crop-image" style={{ aspectRatio: `${w} / ${h}` }}>
        <img
          src={image.src}
          alt={image.alt}
          width={width}
          height={height}
          loading="lazy"
          style={{ width: percentOf(width, w), left: `-${percentOf(x, w)}`, top: `-${percentOf(y, h)}` }}
        />
      </span>
    </SizedPlate>
  );
}

// 更新履歴の各バージョンへの直リンクをコピーするボタン。summary の中にあるため開閉を止めつつ、右クリックでも URL を取れる <a> を使う
function VersionLink({ id }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copy = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      event.stopPropagation();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const url = new URL(`#${id}`, window.location.href).href;
    window.history.replaceState(null, '', `#${id}`);
    const markCopied = () => {
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(markCopied, () => {
        fallbackCopy(url);
        markCopied();
      });
    } else {
      fallbackCopy(url);
      markCopied();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === ' ') {
      copy(event);
    }
  };

  return (
    <a
      href={`#${id}`}
      onClick={copy}
      onKeyDown={handleKeyDown}
      className={copied ? 'changelog-version__link changelog-version__link--copied' : 'changelog-version__link'}
      aria-label={`${id} のリンクをコピー`}
    >
      <svg className="changelog-version__link-icon" viewBox="0 0 16 16" aria-hidden="true">
        <path
          d="M6.8 9.2a3 3 0 0 0 4.2 0l2-2a3 3 0 1 0-4.2-4.2L7.7 4.1M9.2 6.8a3 3 0 0 0-4.2 0l-2 2a3 3 0 1 0 4.2 4.2l1.1-1.1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
      <span aria-live="polite">{copied ? 'コピーしました' : 'リンク'}</span>
    </a>
  );
}

function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
  } finally {
    document.body.removeChild(area);
  }
}

export default {
  ...MDXComponents,
  img: ZoomableImage,
  p: Paragraph,
  table: Table,
  Figure,
  AnnotatedImage,
  Spot,
  CropImage,
  VersionLink,
};
