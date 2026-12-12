import { useEffect, useState } from "react";
import { initApp } from "@freeappstore/sdk";
import {
  type NavItem,
  type ShellNavContext,
  activeHref,
  ProfilePage,
  Shell,
  useDocumentTitle,
} from "@freeappstore/sdk/ui";
import MixerWorkbench, { type WorkbenchPage } from "./components/MixerWorkbench";
import { HowToUse } from "./components/Help/HowToUse";

export const fas = initApp({ appId: "soundscape-lofi" });

const NAV: NavItem[] = [
  { label: "Mixer", href: "/", title: "Mixer — Soundscape Lo-Fi" },
  { label: "Presets", href: "/presets", title: "Presets — Soundscape Lo-Fi" },
  { label: "Saved Mixes", href: "/mixes", title: "Saved Mixes — Soundscape Lo-Fi" },
];

const PROFILE_HREF = "/profile";

function pageFor(path: string): WorkbenchPage | "profile" {
  if (path.startsWith("/presets")) return "presets";
  if (path.startsWith("/mixes")) return "mixes";
  if (path.startsWith(PROFILE_HREF)) return "profile";
  return "mixer";
}

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, "", to);
    setPath(new URL(to, window.location.origin).pathname);
  };

  const page = pageFor(path);
  const isProfile = page === "profile";

  return (
    <Shell
      app={fas}
      appName="Soundscape Lo-Fi"
      nav={NAV}
      renderNav={(ctx) => <AppNav {...ctx} />}
      onNavigate={navigate}
      profileHref={PROFILE_HREF}
      headerAppearance={false}
    >
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6">
        {isProfile && (
          <ProfileScreen />
        )}
        {/* The mixer stays mounted on every route so playback, channel levels and
            the sleep timer survive page changes; it is only hidden on Profile. */}
        <div hidden={isProfile}>
          <MixerWorkbench page={isProfile ? null : page} onNavigate={navigate} />
        </div>
      </div>
    </Shell>
  );
}

function ProfileScreen() {
  useDocumentTitle("Profile — Soundscape Lo-Fi");
  return (
    <ProfilePage app={fas}>
      <HowToUse />
    </ProfilePage>
  );
}

/**
 * Main nav that never collapses into a menu button. On desktop it sits inline
 * in the topbar like the SDK NavBar; below 640px it drops to its own full-width
 * row of three tabs so every page stays one tap away.
 */
function AppNav({ items, currentPath, onNavigate }: ShellNavContext) {
  const current = activeHref(items, currentPath);
  return (
    <nav aria-label="Main" className="order-last w-full sm:order-none sm:mx-2 sm:w-auto sm:flex-auto">
      <ul className="m-0 grid list-none grid-cols-3 gap-1 p-0 sm:flex sm:items-center">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate(item.href);
              }}
              className="flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-sm px-2 text-[0.9rem] font-semibold text-muted no-underline hover:bg-line hover:text-ink aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
