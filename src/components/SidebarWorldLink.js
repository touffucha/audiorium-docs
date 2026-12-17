import React from 'react';
import { links } from '@site/src/links';

// 左サイドバーの下部に常駐する公開ワールドへのリンク。面は塗らず、アイコンを添えて静かに見分けられる形にする
export default function SidebarWorldLink() {
  return (
    <div className="sidebar-world">
      <a
        className="sidebar-world__link"
        href={links.world}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="sidebar-world__label">
          <svg className="sidebar-world__globe" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M3.8 12h16.4M12 3.5c2.6 2.5 4 5.4 4 8.5s-1.4 6-4 8.5c-2.6-2.5-4-5.4-4-8.5s1.4-6 4-8.5Z" />
          </svg>
          <span>公開ワールドで試す</span>
        </span>
        <svg className="sidebar-world__icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6 3h7v7M13 3 6.5 9.5M11 10.5V13H3V5h2.5" />
        </svg>
      </a>
    </div>
  );
}
