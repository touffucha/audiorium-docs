import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

let pendingTimer = null;
let scrollTimer = null;

// 更新履歴で折りたたまれているバージョン（#v0.14 など）やその中の見出しへ直リンクされたとき、自動で開いてその位置へ合わせる
function openTargetedVersion() {
  pendingTimer = null;
  const rawHash = window.location.hash;
  if (!rawHash || rawHash.length <= 1) return;
  let id;
  try {
    id = decodeURIComponent(rawHash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const details = target.closest('details.changelog-version');
  if (!details) return;

  const scrollToTarget = () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = null;
    target.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  if (details.getAttribute('data-collapsed') === 'true' || !details.open) {
    const summary = details.querySelector(':scope > summary');
    if (summary) summary.click();
    const content = details.querySelector(':scope > div');
    if (content) {
      content.addEventListener('transitionend', scrollToTarget, { once: true });
    }
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(scrollToTarget, 380);
  }
}

function scheduleOpen() {
  if (!window.location.hash) return;
  window.clearTimeout(pendingTimer);
  pendingTimer = window.setTimeout(openTargetedVersion, 50);
}

if (ExecutionEnvironment.canUseDOM) {
  window.addEventListener('hashchange', scheduleOpen);
  scheduleOpen();
}

export function onRouteDidUpdate({ location }) {
  if (location.hash) {
    scheduleOpen();
  }
}
