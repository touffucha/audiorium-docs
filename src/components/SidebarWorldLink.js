import React from 'react';
import { links } from '@site/src/links';

// 左サイドバーの下部に常駐する公開ワールドへの誘導。メニューの表示領域を圧迫しないよう 1 行で固定する
export default function SidebarWorldLink() {
  return (
    <div className="sidebar-world">
      <a
        className="sidebar-world__link"
        href={links.world}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="sidebar-world__title">公開ワールドで試す</span>
        <svg className="sidebar-world__icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6 3h7v7M13 3 6.5 9.5M11 10.5V13H3V5h2.5" />
        </svg>
      </a>
    </div>
  );
}
