import { localeCookie, localeHtmlLang, replaceLocalePath, type Locale } from "@/lib/i18n/config";

const PHONE_STAGE = "[data-phone-parallax=stage]";
const TRANSITION_TIMEOUT = 3500;
let switchingLocale = false;

function waitForPage(checkReady: () => boolean) {
  return new Promise<void>((resolve) => {
    const observer = new MutationObserver(check);
    const timeout = window.setTimeout(finish, TRANSITION_TIMEOUT);

    function finish() {
      observer.disconnect();
      window.clearTimeout(timeout);
      resolve();
    }

    function check() {
      if (checkReady()) finish();
    }

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributeFilter: ["lang"],
    });
    check();
  });
}

export function switchLocale(locale: Locale, navigate: (href: string) => void) {
  if (switchingLocale) return;
  switchingLocale = true;

  const { pathname, search, hash } = window.location;
  const nextPathname = replaceLocalePath(pathname, locale);
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;

  function update() {
    navigate(`${nextPathname}${search}${hash}`);
    return waitForPage(() => window.location.pathname === nextPathname &&
      document.documentElement.lang === localeHtmlLang[locale]);
  }

  function finish() {
    switchingLocale = false;
  }

  const stage = document.querySelector<HTMLElement>(PHONE_STAGE);
  const bounds = stage?.getBoundingClientRect();
  const visiblePhone = stage?.dataset.sceneStatus === "ready" &&
    !!bounds && bounds.bottom > 0 && bounds.top < window.innerHeight;

  if (visiblePhone || !document.startViewTransition || !CSS.supports("selector(:active-view-transition-type(locale-switch))")) {
    void update().then(finish, finish);
    return;
  }

  const transition = document.startViewTransition({
    update,
    types: ["locale-switch"],
  });

  void transition.finished.then(finish, finish);
}
