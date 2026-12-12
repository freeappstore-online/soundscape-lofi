import { useEffect, useState } from "react";
import { initApp } from "@freeappstore/sdk";
import { type NavItem, ProfilePage, Shell, useDocumentTitle } from "@freeappstore/sdk/ui";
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
