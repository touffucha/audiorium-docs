import fs from 'fs';
import path from 'path';

const Changelog = path.join('docs', 'changelog.md');
const FirstVersion = /<details id="v(\d+\.\d+(?:\.\d+)?)"/;

// 更新履歴の一番上のバージョンを latest-version.json に書き出す。販売済みの Audiorium の Inspector がこの URL を読むため、ファイル名と場所を変えない
export default function latestVersion({ siteDir }) {
  return {
    name: 'latest-version',
    async postBuild({ outDir }) {
      const version = fs.readFileSync(path.join(siteDir, Changelog), 'utf8').match(FirstVersion)?.[1];
      if (!version) throw new Error(`${Changelog} に <details id="v1.2.3"> の形の見出しがありません。`);
      fs.writeFileSync(path.join(outDir, 'latest-version.json'), JSON.stringify({ version }));
    },
  };
}
