import React from "react";
import { AbsoluteFill } from "remotion";
import { fontFamily } from "./styles/fonts";
import { MockBrowser } from "./components/MockBrowser";
import { MockFeed } from "./components/MockFeed";
import { PopupModal } from "./components/PopupModal";
import { ExtensionLogo } from "./components/ExtensionLogo";

const Frame: React.FC<{ title: string; sub: string; children: React.ReactNode }> = ({ title, sub, children }) => (
  <AbsoluteFill style={{ backgroundColor: "#070B14", alignItems: "center", padding: "36px 40px 0", fontFamily }}>
    <h1 style={{ margin: 0, fontSize: 44, fontWeight: 900, color: "#fff", letterSpacing: "-0.03em" }}>{title}</h1>
    <div style={{ marginTop: 6, fontSize: 20, fontWeight: 600, color: "#94A3B8" }}>{sub}</div>
    <div style={{ marginTop: 24, width: 1100, height: 640, position: "relative" }}>{children}</div>
  </AbsoluteFill>
);

const Feed: React.FC<{ progress: number; popup?: boolean }> = ({ progress, popup }) => (
  <MockBrowser extensionActive={progress === 1} highlightExtension={!!popup}>
    <div style={{ height: "100%", position: "relative", paddingTop: 10 }}>
      <MockFeed blockProgress={progress} />
      {popup && (
        <div style={{ position: "absolute", top: 10, right: 30, zIndex: 50 }}>
          <PopupModal isToggled />
        </div>
      )}
    </div>
  </MockBrowser>
);

export const ShotBefore = () => (
  <Frame title="Tired of Reels taking over your feed?" sub="Short-form video trays everywhere you scroll.">
    <Feed progress={0} />
  </Frame>
);

export const ShotAfter = () => (
  <Frame title="One click. Zero Reels." sub="Reels are hidden instantly, no page reload.">
    <Feed progress={1} popup />
  </Frame>
);

const toggles: [string, boolean][] = [
  ["Block Reels", true],
  ["Reels in feed & menus", true],
  ["Redirect Reel pages", true],
  ["Hide Stories", false],
  ["Hide Suggested for you", false],
];

export const ShotControls = () => (
  <Frame title="You decide what disappears" sub="Master switch plus per-section toggles. Synced across your browsers.">
    <div style={{ display: "flex", justifyContent: "center", paddingTop: 20 }}>
      <div style={{ width: 620, background: "#0F172A", borderRadius: 20, padding: 36, border: "1px solid rgba(255,255,255,.14)", color: "#F8FAFC" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <ExtensionLogo size={56} glow={false} />
          <span style={{ fontSize: 32, fontWeight: 800, color: "#38BDF8" }}>Reels Blocker</span>
        </div>
        {toggles.map(([label, on]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,.08)", fontSize: 24, fontWeight: 600 }}>
            {label}
            <div style={{ position: "relative", width: 68, height: 38, borderRadius: 38, background: on ? "#1877F2" : "#475569" }}>
              <div style={{ position: "absolute", top: 4, left: on ? 34 : 4, width: 30, height: 30, borderRadius: "50%", background: "#fff" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </Frame>
);

export const PromoTile = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg,#070B14,#0B2A5B)", alignItems: "center", justifyContent: "center", gap: 14, fontFamily }}>
    <ExtensionLogo size={84} glow={false} />
    <div style={{ fontSize: 40, fontWeight: 900, color: "#fff", letterSpacing: "-0.03em" }}>Reels Blocker</div>
    <div style={{ fontSize: 18, fontWeight: 600, color: "#94A3B8" }}>A feed without the Reels</div>
  </AbsoluteFill>
);
