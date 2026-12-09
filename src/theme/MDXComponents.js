import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import MDXComponents from '@theme-original/MDXComponents';

const CaptureScale = 1.5;
const FullHash = '#full';

const pageScaleWidth = (image) => Math.round(image.naturalWidth / CaptureScale);

// <Figure> の中では、画像の段落を figure で包まず、画像だけを出す（図の外枠は <Figure> が持つ）
const InFigure = createContext(false);

function Lightbox({ src, alt, width, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <img src={src} alt={alt} style={{ width }} />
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
      {zoomedWidth > 0 && <Lightbox src={src} alt={props.alt} width={zoomedWidth} onClose={() => setZoomedWidth(0)} />}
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

export default {
  ...MDXComponents,
  img: ZoomableImage,
  p: Paragraph,
  table: Table,
  Figure,
};
