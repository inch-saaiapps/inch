<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Inch — One step is enough</title>
  <meta name="description" content="A calm student planner that turns overwhelming assignments into one small, doable step—with AI guidance, voice capture, ambient focus, and calendar sync." />
  <meta property="og:title" content="Inch — One step is enough" />
  <meta property="og:description" content="Stop staring at overdue lists. Inch breaks work into calm, logical steps and guides you through them." />
  <meta property="og:type" content="website" />
  <meta name="theme-color" content="#FAF8F3" />
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='24' fill='%2315130F'/><text x='50' y='68' font-size='58' text-anchor='middle' fill='%23D4B475' font-family='Georgia, serif'>i.</text></svg>" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <script src="https://accounts.google.com/gsi/client" async defer></script>
  <style>
    :root {
      --bg: #FAF8F3;
      --bg-elevated: #FFFFFF;
      --bg-subtle: #F2EEE4;
      --bg-glass: rgba(250, 248, 243, 0.84);
      --ink: #15130F;
      --ink-secondary: #5E574A;
      --ink-muted: #968D7C;
      --border: rgba(168, 135, 70, 0.14);
      --border-strong: rgba(168, 135, 70, 0.34);
      --specular: rgba(255, 255, 255, 0.9);
      --accent: #A88746;
      --accent-glow: rgba(168, 135, 70, 0.18);
      --accent-soft: rgba(168, 135, 70, 0.09);
      --sage: #46684D;
      --sage-soft: rgba(70, 104, 77, 0.11);
      --amber: #B57D28;
      --amber-soft: rgba(181, 125, 40, 0.11);
      --gcal: #8E7340;
      --shadow-sm: 0 1px 2px rgba(21, 19, 15, 0.04);
      --shadow-md: 0 16px 44px -8px rgba(135, 107, 52, 0.11), 0 2px 6px rgba(21, 19, 15, 0.04);
      --shadow-lg: 0 30px 80px -12px rgba(21, 19, 15, 0.16), 0 4px 14px rgba(168, 135, 70, 0.08);
      --radius-xl: 24px;
      --radius-lg: 18px;
      --radius-md: 12px;
      --radius-sm: 9px;
      --spring: cubic-bezier(0.16, 1, 0.3, 1);
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-serif: 'Instrument Serif', Georgia, serif;
      --font-mono: 'JetBrains Mono', monospace;
    }

    [data-theme="dark"] {
      --bg: #09090B;
      --bg-elevated: #121216;
      --bg-subtle: #1A191E;
      --bg-glass: rgba(12, 12, 15, 0.84);
      --ink: #F5F0E6;
      --ink-secondary: #B5AA95;
      --ink-muted: #736B5C;
      --border: rgba(212, 180, 117, 0.13);
      --border-strong: rgba(212, 180, 117, 0.32);
      --specular: rgba(212, 180, 117, 0.12);
      --accent: #D4B475;
      --accent-glow: rgba(212, 180, 117, 0.22);
      --accent-soft: rgba(212, 180, 117, 0.11);
      --sage: #7CB38F;
      --sage-soft: rgba(124, 179, 143, 0.13);
      --amber: #E2B45A;
      --amber-soft: rgba(226, 180, 90, 0.13);
      --gcal: #D4B475;
      --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.5);
      --shadow-md: 0 18px 48px rgba(0, 0, 0, 0.58), 0 0 0 1px rgba(212, 180, 117, 0.05);
      --shadow-lg: 0 36px 84px rgba(0, 0, 0, 0.78);
    }

    body.ambient-on {
      --bg: #0B0C10; --bg-elevated: rgba(18, 18, 24, 0.68); --bg-subtle: rgba(30, 29, 38, 0.72);
      --bg-glass: rgba(14, 14, 19, 0.78); --ink: #F7F3EA; --ink-secondary: #D4CBB8; --ink-muted: #9E9482;
      --border: rgba(212, 180, 117, 0.24); --border-strong: rgba(212, 180, 117, 0.44);
      --specular: rgba(255, 255, 255, 0.12); --accent: #D4B475; background: #0B0C10 !important;
    }
    body.ambient-on::before { display: none; }
    body.ambient-on .card, body.ambient-on .todoist-row, body.ambient-on .todoist-quickbar,
    body.ambient-on .dump-box, body.ambient-on .row-card, body.ambient-on .day-col,
    body.ambient-on .board-col, body.ambient-on .stat-card, body.ambient-on .matrix-quad,
    body.ambient-on .pill-btn, body.ambient-on .icon-btn, body.ambient-on .drowning-trigger {
      backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
    }

    .ambient-layer { position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0; transition: opacity 0.8s var(--spring); background-size: cover; background-position: center; }
    body.ambient-on .ambient-layer { opacity: 1; }
    .ambient-scrim { position: absolute; inset: 0; z-index: 1; background: radial-gradient(circle at 50% 35%, rgba(10, 11, 15, 0.30), rgba(8, 8, 12, 0.72)); }
    #rainCanvas { position: absolute; inset: 0; z-index: 2; width: 100%; height: 100%; display: none; }
    body.ambient-on.ambient-rain #rainCanvas { display: block; }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { background: var(--bg); color: var(--ink); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; line-height: 1.5; min-height: 100vh; overflow-x: hidden; scroll-behavior: smooth; transition: background 0.5s var(--spring), color 0.5s var(--spring); }
    body::before { content: ''; position: fixed; top: -180px; left: 50%; transform: translateX(-50%); width: 900px; height: 420px; background: radial-gradient(ellipse at center, var(--accent-glow) 0%, transparent 70%); pointer-events: none; z-index: 0; opacity: 0.65; }

    button, input, textarea, select { font-family: inherit; color: inherit; }
    button { cursor: pointer; border: none; background: none; transition: transform 0.28s var(--spring), background 0.28s var(--spring), color 0.28s var(--spring), opacity 0.28s var(--spring), box-shadow 0.28s var(--spring), border-color 0.28s var(--spring); }
    button:active { transform: scale(0.96); }

    /* Launch Website */
    #landingView { position: relative; z-index: 2; }
    .site-nav-wrap { position: sticky; top: 0; z-index: 30; background: var(--bg-glass); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); }
    .site-nav { max-width: 1080px; margin: 0 auto; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .site-links { display: flex; align-items: center; gap: 24px; }
    .site-links a { font-size: 13.5px; font-weight: 500; color: var(--ink-secondary); text-decoration: none; }
    .site-links a:hover { color: var(--ink); }
    .site-hero { max-width: 840px; margin: 64px auto 88px; padding: 0 24px; text-align: center; }
    .eyebrow { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); padding: 5px 12px; border-radius: 999px; background: var(--accent-soft); border: 1px solid var(--border); margin-bottom: 22px; }
    .site-h1 { font-family: var(--font-serif); font-size: clamp(48px, 7.5vw, 84px); line-height: 0.97; letter-spacing: -0.03em; font-weight: 400; margin-bottom: 20px; }
    .site-lead { font-size: 17.5px; color: var(--ink-secondary); max-width: 580px; margin: 0 auto 34px; line-height: 1.6; }
    .site-cta-row { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; margin-bottom: 54px; }
    .preview-stage { max-width: 560px; margin: 0 auto; text-align: left; background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-xl); padding: 28px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-lg); }
    .site-section { max-width: 1040px; margin: 0 auto 104px; padding: 0 24px; }
    .section-head { text-align: center; max-width: 600px; margin: 0 auto 48px; }
    .section-h2 { font-family: var(--font-serif); font-size: clamp(34px, 5vw, 50px); font-weight: 400; line-height: 1.06; margin-bottom: 10px; }
    .compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    @media (max-width: 720px) { .compare-grid { grid-template-columns: 1fr; } }
    .compare-card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 28px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-md); }
    .compare-card.highlight { border-color: var(--accent); }
    .compare-list { list-style: none; display: flex; flex-direction: column; gap: 11px; margin-top: 16px; font-size: 14px; color: var(--ink-secondary); }
    .steps-3, .bento-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; }
    .bento-card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 26px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-md); }
    .bento-num { font-family: var(--font-mono); font-size: 11px; color: var(--accent); margin-bottom: 12px; }
    .bento-title { font-size: 17px; font-weight: 600; margin-bottom: 6px; }
    .bento-desc { font-size: 13.5px; color: var(--ink-secondary); line-height: 1.55; }
    .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 18px; align-items: stretch; }
    .price-card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 30px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-md); display: flex; flex-direction: column; justify-content: space-between; }
    .price-card.featured { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent), var(--shadow-lg); }
    .price-amount { font-family: var(--font-serif); font-size: 52px; line-height: 1; margin: 14px 0 6px; }
    .price-list { list-style: none; margin: 20px 0 28px; display: flex; flex-direction: column; gap: 10px; font-size: 13.5px; color: var(--ink-secondary); }
    .price-list li::before { content: '✓'; color: var(--accent); margin-right: 9px; font-weight: 600; }
    .faq-list { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
    .faq-item { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 18px 22px; cursor: pointer; }
    .faq-q { font-size: 15px; font-weight: 500; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .faq-a { font-size: 13.5px; color: var(--ink-secondary); margin-top: 10px; display: none; line-height: 1.6; }
    .faq-item.open .faq-a { display: block; }
    .site-footer { border-top: 1px solid var(--border); padding: 36px 24px; max-width: 1040px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; font-size: 12.5px; color: var(--ink-muted); }

    /* App Shell */
    .app-shell { position: relative; z-index: 2; max-width: 960px; margin: 0 auto; padding: 22px 22px 124px; display: none; }
    .topbar { display: flex; align-items: center; justify-content: space-between; padding: 6px 0 30px; gap: 12px; flex-wrap: wrap; }
    .brand { display: flex; align-items: baseline; gap: 11px; }
    .brand-wordmark { font-family: var(--font-serif); font-size: 32px; letter-spacing: -0.025em; line-height: 1; }
    .brand-dot { color: var(--accent); }
    .brand-sub { font-size: 12px; color: var(--ink-muted); }
    .topbar-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .pill-btn { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 13px; border-radius: 999px; background: var(--bg-elevated); border: 1px solid var(--border); box-shadow: inset 0 1px 0 var(--specular), var(--shadow-sm); font-size: 12.5px; font-weight: 500; color: var(--ink-secondary); }
    .pill-btn:hover { border-color: var(--border-strong); color: var(--ink); transform: translateY(-1px); }
    .pill-btn.connected { border-color: var(--accent); color: var(--accent); }
    .icon-btn { width: 34px; height: 34px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; background: var(--bg-elevated); border: 1px solid var(--border); box-shadow: inset 0 1px 0 var(--specular), var(--shadow-sm); color: var(--ink-secondary); }
    .kbd { font-family: var(--font-mono); font-size: 10px; padding: 1px 5px; border-radius: 5px; background: var(--bg-subtle); color: var(--ink-muted); border: 1px solid var(--border); }

    .nav-wrap { position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%); z-index: 40; display: none; }
    .nav-dock { position: relative; display: flex; align-items: center; padding: 5px; border-radius: 999px; background: var(--bg-glass); backdrop-filter: blur(26px); -webkit-backdrop-filter: blur(26px); border: 1px solid var(--border-strong); box-shadow: inset 0 1px 0 var(--specular), var(--shadow-lg); }
    .nav-pill-bg { position: absolute; top: 5px; bottom: 5px; left: 5px; border-radius: 999px; background: var(--ink); transition: transform 0.45s var(--spring), width 0.45s var(--spring); z-index: 0; pointer-events: none; }
    .nav-item { position: relative; z-index: 1; padding: 8px 18px; border-radius: 999px; font-size: 13px; font-weight: 500; color: var(--ink-secondary); white-space: nowrap; }
    .nav-item.active { color: var(--bg); }

    .view { display: none; }
    .view.active { display: block; }
    .stagger { opacity: 0; transform: translateY(16px); animation: staggerIn 0.6s var(--spring) forwards; animation-delay: calc(var(--i, 0) * 60ms); }
    @keyframes staggerIn { to { opacity: 1; transform: translateY(0); } }

    .view-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
    .hero-prompt { font-family: var(--font-serif); font-size: clamp(32px, 4.5vw, 44px); line-height: 1.06; letter-spacing: -0.025em; font-weight: 400; margin-bottom: 6px; }
    .hero-sub { font-size: 14px; color: var(--ink-secondary); }
    .seg-control { display: inline-flex; padding: 3px; border-radius: 999px; background: var(--bg-subtle); border: 1px solid var(--border); }
    .seg-btn { padding: 6px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 500; color: var(--ink-secondary); }
    .seg-btn.active { background: var(--bg-elevated); color: var(--ink); box-shadow: var(--shadow-sm); }

    .card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 28px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-md); transition: transform 0.35s var(--spring), opacity 0.35s var(--spring), box-shadow 0.35s var(--spring), border-color 0.35s var(--spring); }
    .focus-card:hover { box-shadow: inset 0 1px 0 var(--specular), var(--shadow-lg); border-color: var(--border-strong); transform: translateY(-2px); }
    .focus-card.completing { opacity: 0; transform: translateY(-22px) scale(0.965); }
    .focus-card.shrinking .step-title { animation: softMorph 0.45s var(--spring); }
    @keyframes softMorph { 0% { opacity: 0.2; filter: blur(4px); transform: scale(0.98); } 100% { opacity: 1; filter: blur(0); transform: scale(1); } }

    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 20px; border-radius: var(--radius-md); font-size: 13.5px; font-weight: 500; letter-spacing: -0.01em; }
    .btn-primary { background: var(--ink); color: var(--bg); }
    .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
    .btn-gold { background: var(--accent); color: #FFFFFF; }
    [data-theme="dark"] .btn-gold, body.ambient-on .btn-gold { color: #09090B; }
    .btn-secondary { background: var(--bg-subtle); color: var(--ink); border: 1px solid var(--border); }
    .btn-ghost { background: transparent; color: var(--ink-muted); padding: 0 12px; }
    .btn-ghost:hover { color: var(--ink); }
    .btn-sm { height: 32px; padding: 0 12px; font-size: 12px; border-radius: var(--radius-sm); }

    .mic-btn { display: inline-flex; align-items: center; gap: 7px; height: 32px; padding: 0 13px; border-radius: 999px; background: var(--bg-subtle); border: 1px solid var(--border); font-size: 12px; font-weight: 500; color: var(--ink-secondary); }
    .mic-btn.listening { background: var(--accent); color: #FFFFFF; border-color: var(--accent); animation: micPulse 1.8s ease-in-out infinite; }
    @keyframes micPulse { 0%, 100% { box-shadow: 0 0 0 0 var(--accent-glow); } 50% { box-shadow: 0 0 0 10px transparent; } }

    .tag { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 500; padding: 3px 10px; border-radius: 999px; background: var(--bg-subtle); color: var(--ink-secondary); }
    .tag-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
    .tag.amber { background: var(--amber-soft); color: var(--amber); }
    .tag.sage { background: var(--sage-soft); color: var(--sage); }

    .focus-stack { display: flex; flex-direction: column; gap: 16px; }
    .card-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 18px; flex-wrap: wrap; }
    .step-title { font-size: 22px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.32; margin-bottom: 6px; }
    .task-parent { font-size: 13px; color: var(--ink-muted); margin-bottom: 24px; }
    .card-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .check-svg { width: 16px; height: 16px; stroke: currentColor; stroke-width: 2.2; fill: none; stroke-linecap: round; stroke-linejoin: round; }

    .today-footer { margin-top: 28px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .drowning-trigger { padding: 11px 20px; border-radius: 999px; background: var(--bg-elevated); border: 1px solid var(--border-strong); font-size: 13px; font-weight: 500; color: var(--ink-secondary); }

    .inbox-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; position: relative; }
    .search-pill { display: flex; align-items: center; gap: 8px; height: 34px; padding: 0 12px; border-radius: 999px; background: var(--bg-elevated); border: 1px solid var(--border); min-width: 200px; flex: 1; max-width: 300px; }
    .search-pill input { border: none; outline: none; background: transparent; font-size: 12.5px; width: 100%; }
    .display-popover { position: absolute; top: 42px; right: 0; width: 310px; z-index: 60; background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-lg); padding: 16px; box-shadow: var(--shadow-lg); display: none; }
    .display-popover.open { display: block; animation: fadeModal 0.22s var(--spring); }
    .layout-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 8px 0 14px; }
    .layout-tile { padding: 9px 4px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--bg-subtle); font-size: 11.5px; font-weight: 500; color: var(--ink-secondary); }
    .layout-tile.active { background: var(--ink); color: var(--bg); border-color: var(--ink); }
    .pop-row { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; font-size: 12.5px; }
    .pop-select { height: 28px; padding: 0 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg-subtle); font-size: 12px; outline: none; }

    .todoist-quickbar { background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-lg); padding: 14px 16px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-md); margin-bottom: 16px; }
    .todoist-input-row { display: flex; align-items: center; gap: 10px; }
    .todoist-input { flex: 1; border: none; outline: none; background: transparent; font-size: 15px; padding: 4px 0; }
    .todoist-live-chips { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border); }

    .group-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 2px 6px; font-size: 12.5px; font-weight: 600; color: var(--ink-secondary); }
    .todoist-row { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 13px 16px; box-shadow: inset 0 1px 0 var(--specular), var(--shadow-sm); }
    .todoist-row-main { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    .todoist-left { display: flex; align-items: flex-start; gap: 12px; flex: 1; min-width: 0; }
    .todoist-circle { width: 20px; height: 20px; border-radius: 50%; margin-top: 2px; flex-shrink: 0; border: 1.8px solid var(--ink-muted); display: flex; align-items: center; justify-content: center; }
    .todoist-circle.p-urgent { border-color: var(--amber); background: var(--amber-soft); }
    .todoist-circle.p-soon { border-color: var(--accent); background: var(--accent-soft); }
    .todoist-circle svg { width: 11px; height: 11px; opacity: 0; stroke: var(--sage); stroke-width: 2.5; fill: none; }
    .todoist-circle:hover svg { opacity: 1; }
    .todoist-title { font-size: 14.5px; font-weight: 500; line-height: 1.35; }
    .todoist-meta { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 5px; }
    .todoist-substeps { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border); padding-left: 32px; display: none; flex-direction: column; gap: 6px; }
    .todoist-substeps.open { display: flex; }

    .board-grid { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 12px; align-items: flex-start; }
    .board-col { min-width: 265px; max-width: 290px; flex: 1; background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
    .board-card { background: var(--bg-subtle); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 11px 12px; cursor: grab; }
    .board-add-btn { text-align: left; font-size: 12.5px; color: var(--ink-muted); padding: 6px 4px; }
    .task-table-wrap { overflow-x: auto; background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); }
    .task-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
    .task-table th, .task-table td { padding: 12px 14px; border-bottom: 1px solid var(--border); }

    .timeline-card { padding: 20px; }
    .timeline-scroll { position: relative; height: 500px; overflow-y: auto; border-top: 1px solid var(--border); margin-top: 14px; }
    .timeline-hours { position: relative; height: 960px; }
    .hour-row { position: absolute; left: 0; right: 0; height: 60px; border-bottom: 1px solid var(--border); display: flex; align-items: flex-start; }
    .hour-row:hover { background: var(--accent-soft); cursor: pointer; }
    .hour-label { width: 52px; font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-muted); padding: 4px 10px 0 0; text-align: right; }
    .now-line { position: absolute; left: 52px; right: 0; height: 2px; background: var(--accent); z-index: 5; pointer-events: none; }
    .cal-event { position: absolute; left: 58px; right: 6px; border-radius: 10px; padding: 7px 11px; background: var(--bg-subtle); border-left: 3px solid var(--accent); z-index: 3; overflow: hidden; cursor: grab; }
    .cal-event.gcal-synced { background: var(--accent-soft); border-left-color: var(--gcal); }
    .cal-event-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .cal-event-title { font-size: 12.5px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cal-event-meta { font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-muted); }

    .dump-box { background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-xl); padding: 22px; margin-bottom: 22px; }
    .dump-textarea { width: 100%; min-height: 92px; border: none; outline: none; resize: vertical; background: transparent; font-size: 15.5px; line-height: 1.6; }
    .dump-toolbar { display: flex; align-items: center; justify-content: space-between; padding-top: 12px; border-top: 1px solid var(--border); gap: 10px; flex-wrap: wrap; }
    .list-stack { display: flex; flex-direction: column; gap: 9px; }
    .row-card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .mini-select { height: 30px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg-subtle); font-size: 12px; outline: none; }

    .matrix-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 680px) { .matrix-grid { grid-template-columns: 1fr; } }
    .matrix-quad { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 18px; min-height: 160px; }

    .week-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .day-col { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 15px; display: flex; flex-direction: column; gap: 8px; min-height: 160px; }
    .day-col.today { border-color: var(--border-strong); box-shadow: var(--shadow-md); }
    .block-card { padding: 10px 11px; border-radius: var(--radius-sm); background: var(--bg-subtle); border-left: 3px solid var(--accent); display: flex; flex-direction: column; gap: 3px; }
    .gcal-link { font-size: 11px; color: var(--ink-secondary); text-decoration: none; font-weight: 500; }

    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 14px; }
    .field label { display: block; font-size: 12px; color: var(--ink-muted); margin-bottom: 5px; font-weight: 500; }
    .input { width: 100%; height: 40px; padding: 0 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-strong); background: var(--bg); font-size: 13.5px; outline: none; }
    .day-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 14px; }
    .chip-toggle { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); font-size: 12.5px; font-weight: 500; color: var(--ink-secondary); }
    .chip-toggle.selected { background: var(--ink); color: var(--bg); border-color: var(--ink); }
    .swatch-row { display: flex; gap: 8px; align-items: center; }
    .swatch { width: 22px; height: 22px; border-radius: 50%; border: 2px solid transparent; }
    .swatch.selected { border-color: var(--ink); transform: scale(1.12); }

    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; margin-bottom: 20px; }
    .stat-card { background: var(--bg-elevated); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px; }
    .stat-num { font-family: var(--font-serif); font-size: 42px; line-height: 1; margin-bottom: 6px; }
    .bar-chart { display: flex; align-items: flex-end; gap: 12px; height: 130px; padding-top: 18px; }
    .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 7px; height: 100%; justify-content: flex-end; }
    .bar-fill { width: 100%; max-width: 34px; border-radius: 8px 8px 4px 4px; background: var(--accent); opacity: 0.9; min-height: 4px; transition: height 0.7s var(--spring); }

    .guide-messages { max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; margin: 14px 0; padding-right: 4px; }
    .guide-msg { padding: 13px 16px; border-radius: var(--radius-md); font-size: 14px; line-height: 1.6; white-space: pre-wrap; }
    .guide-msg.ai { background: var(--bg-subtle); border-left: 3px solid var(--accent); }
    .guide-msg.user { background: var(--accent-soft); align-self: flex-end; max-width: 85%; }

    /* FULL-SCREEN CHATGPT-STYLE INTERFACE */
    #chatOverlay {
      position: fixed; inset: 0; z-index: 150; background: var(--bg);
      display: none; grid-template-columns: 260px 1fr;
    }
    #chatOverlay.active { display: grid; animation: fadeModal 0.3s var(--spring); }
    .chat-sidebar {
      background: var(--bg-subtle); border-right: 1px solid var(--border);
      padding: 18px 14px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto;
    }
    .chat-hist-item {
      width: 100%; text-align: left; padding: 10px 12px; border-radius: var(--radius-sm);
      font-size: 13px; color: var(--ink-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .chat-hist-item:hover, .chat-hist-item.active { background: var(--bg-elevated); color: var(--ink); }
    .chat-main { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }
    .chat-topbar { padding: 14px 24px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
    .chat-scroll { flex: 1; overflow-y: auto; padding: 28px 20px; }
    .chat-thread { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
    .chat-bubble { padding: 14px 18px; border-radius: 16px; font-size: 14.5px; line-height: 1.6; white-space: pre-wrap; max-width: 85%; }
    .chat-bubble.user { background: var(--ink); color: var(--bg); align-self: flex-end; border-bottom-right-radius: 4px; }
    .chat-bubble.ai { background: var(--bg-elevated); border: 1px solid var(--border); align-self: flex-start; border-bottom-left-radius: 4px; }
    .chat-composer-wrap { padding: 16px 20px 24px; border-top: 1px solid var(--border); background: var(--bg); }
    .chat-composer { max-width: 720px; margin: 0 auto; display: flex; gap: 10px; background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: 16px; padding: 8px 12px; box-shadow: var(--shadow-md); }
    .chat-composer input { flex: 1; border: none; outline: none; background: transparent; font-size: 14.5px; }
    @media (max-width: 720px) { #chatOverlay { grid-template-columns: 1fr; } .chat-sidebar { display: none; } }

    .overlay { position: fixed; inset: 0; z-index: 100; background: var(--bg); display: none; align-items: center; justify-content: center; padding: 24px; overflow-y: auto; }
    .overlay.active { display: flex; animation: fadeModal 0.35s var(--spring); }
    @keyframes fadeModal { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }
    .overlay-inner { width: 100%; max-width: 520px; }
    .choice-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 18px 0 24px; }
    .choice-btn { padding: 16px; border-radius: var(--radius-md); background: var(--bg-elevated); border: 1px solid var(--border); text-align: left; font-size: 14.5px; font-weight: 500; }
    .choice-btn.selected { border-color: var(--accent); box-shadow: 0 0 0 1px var(--accent); }

    .timer-ring-wrap { position: relative; width: 210px; height: 210px; margin: 24px auto; display: flex; align-items: center; justify-content: center; }
    .timer-ring-svg { position: absolute; inset: 0; transform: rotate(-90deg); }
    .timer-ring-bg { fill: none; stroke: var(--border); stroke-width: 3; }
    .timer-ring-fg { fill: none; stroke: var(--accent); stroke-width: 3; stroke-linecap: round; transition: stroke-dashoffset 0.9s linear; }
    .timer-display { font-family: var(--font-mono); font-size: 42px; letter-spacing: -0.03em; }

    .modal-backdrop { position: fixed; inset: 0; z-index: 120; background: rgba(10, 10, 12, 0.45); backdrop-filter: blur(8px); display: none; align-items: flex-start; justify-content: center; padding: 8vh 16px 24px; overflow-y: auto; }
    .modal-backdrop.active { display: flex; animation: fadeModal 0.25s var(--spring); }
    .cmd-box { width: 100%; max-width: 540px; background: var(--bg-elevated); border: 1px solid var(--border-strong); border-radius: var(--radius-xl); box-shadow: var(--shadow-lg); overflow: hidden; }
    .cmd-input { width: 100%; padding: 16px 18px; border: none; outline: none; background: transparent; font-size: 15px; border-bottom: 1px solid var(--border); }
    .cmd-list { max-height: 300px; overflow-y: auto; padding: 6px; }
    .cmd-item { width: 100%; text-align: left; padding: 10px 12px; border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: space-between; font-size: 13.5px; }
    .cmd-item:hover { background: var(--bg-subtle); }

    .toast { position: fixed; top: 18px; left: 50%; transform: translateX(-50%) translateY(-16px); background: var(--ink); color: var(--bg); padding: 9px 18px; border-radius: 999px; font-size: 13px; font-weight: 500; opacity: 0; pointer-events: none; z-index: 200; transition: all 0.35s var(--spring); box-shadow: var(--shadow-md); }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    @media (max-width: 640px) {
      .choice-grid { grid-template-columns: 1fr; }
      .brand-sub, .site-links { display: none; }
      .nav-item { padding: 8px 14px; font-size: 12.5px; }
    }
  </style>
</head>
<body>

  <div id="ambientLayer" class="ambient-layer"><div class="ambient-scrim"></div><canvas id="rainCanvas"></canvas></div>
  <audio id="customAudioPlayer" loop></audio>
  <div id="toast" class="toast"></div>

  <!-- ==================== 1. LAUNCH WEBSITE ==================== -->
  <div id="landingView">
    <div class="site-nav-wrap">
      <nav class="site-nav">
        <div class="brand"><span class="brand-wordmark">inch<span class="brand-dot">.</span></span></div>
        <div class="site-links">
          <a href="#why">Why Inch</a><a href="#how">How it Works</a><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button class="icon-btn" onclick="toggleTheme()" title="Toggle Theme"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg></button>
          <button class="btn btn-ghost btn-sm" onclick="openAuthModal('signin')">Sign in</button>
          <button class="btn btn-primary btn-sm" onclick="openAuthModal('signup', 'Gold')">Get Started</button>
        </div>
      </nav>
    </div>

    <section class="site-hero">
      <div class="eyebrow">Built for overwhelmed students</div>
      <h1 class="site-h1">One small step<br>is enough.</h1>
      <p class="site-lead">Stop staring at a wall of overdue assignments. Inch turns everything on your plate into a single doable action—with AI guidance, voice capture, cozy ambient focus, and timezone-aware scheduling.</p>
      <div class="site-cta-row">
        <button class="btn btn-primary" onclick="openAuthModal('signup', 'Calm')">Start Free</button>
        <button class="btn btn-secondary" onclick="enterAppPreview()">Preview App Now</button>
      </div>
      <div class="preview-stage" id="heroPreviewCard">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <span class="tag"><span class="tag-dot" style="background:var(--accent);"></span>AP Lang Prep</span>
          <span class="tag amber">Due Tomorrow</span>
        </div>
        <div id="heroStepText" style="font-size:20px; font-weight:500; letter-spacing:-0.02em; margin-bottom:6px;">Read the prompt &amp; highlight the speaker’s main rhetorical shift</div>
        <div style="font-size:12.5px; color:var(--ink-muted); margin-bottom:20px;">Try clicking below to feel how Inch works</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="heroPreviewDone()">Done</button><button class="btn btn-secondary btn-sm" onclick="heroPreviewSmaller()">Too hard</button></div>
      </div>
    </section>

    <section id="why" class="site-section">
      <div class="section-head"><h2 class="section-h2">Why normal planners fail when you’re stressed.</h2><p class="hero-sub">When everything feels urgent, a giant to-do list creates paralysis—not progress.</p></div>
      <div class="compare-grid">
        <div class="compare-card"><div style="font-size:13px; font-weight:600; color:var(--ink-muted);">TRADITIONAL PLANNERS</div><ul class="compare-list"><li>• Show 25+ tasks at once with angry red overdue badges</li><li>• Give vague labels like “Study for Bio” with no starting point</li><li>• Make you manually drag every block around classes and clubs</li><li>• Guilt-trip you with broken streaks when you need rest</li></ul></div>
        <div class="compare-card highlight"><div style="font-size:13px; font-weight:600; color:var(--accent);">THE INCH WAY</div><ul class="compare-list"><li>• Shows <strong>1–3 focus cards max</strong> (just 1 when overwhelmed)</li><li>• Breaks assignments into <strong>logical steps</strong> &amp; coaches you through them</li><li>• Auto-schedules 25-minute blocks in your <strong>local timezone</strong></li><li>• Includes <strong>“I’m drowning”</strong> mode &amp; a cozy Ambient Studio</li></ul></div>
      </div>
    </section>

    <section id="how" class="site-section">
      <div class="section-head"><h2 class="section-h2">How to use Inch in 30 seconds.</h2><p class="hero-sub">From brain dump to calm execution.</p></div>
      <div class="steps-3">
        <div class="bento-card"><div class="bento-num">STEP 01</div><div class="bento-title">Dump or speak it out</div><div class="bento-desc">Type or hit Speak (<span class="kbd">M</span>): <em>“AP lang prep due in 2 hours”</em>. Inch parses exact deadlines, urgency, and subject automatically.</div></div>
        <div class="bento-card"><div class="bento-num">STEP 02</div><div class="bento-title">Do just the next inch</div><div class="bento-desc">Open Today to see only your most time-sensitive step. Stuck? Click <strong>Too hard</strong> to shrink it, or <strong>Guide me</strong> for live AI tutoring.</div></div>
        <div class="bento-card"><div class="bento-num">STEP 03</div><div class="bento-title">Protect your peace</div><div class="bento-desc">Turn on <strong>Ambient Mode</strong> (<span class="kbd">A</span>) for rain on glass &amp; your own music, and wrap up with the <strong>Daily Shutdown Ritual</strong>.</div></div>
      </div>
    </section>

    <section id="features" class="site-section">
      <div class="section-head"><h2 class="section-h2">Everything you need, nothing loud.</h2></div>
      <div class="bento-grid">
        <div class="bento-card"><div class="bento-num">01 · AI COACH</div><div class="bento-title">Logical steps &amp; live guidance</div><div class="bento-desc">Breaks complex assignments into real, logical steps and lets you branch into a full ChatGPT-style tutor with saved history.</div></div>
        <div class="bento-card"><div class="bento-num">02 · RAPID INBOX</div><div class="bento-title">List, Board, Calendar &amp; Table</div><div class="bento-desc">Time-sensitive sorting (“due in 5 mins” jumps to the top), overdue rescheduling, and drag-and-drop columns.</div></div>
        <div class="bento-card"><div class="bento-num">03 · AMBIENT</div><div class="bento-title">Cozy Ambient Studio</div><div class="bento-desc">Animated rain on glass, midnight study, or upload your own wallpaper and background music.</div></div>
        <div class="bento-card"><div class="bento-num">04 · SCHEDULE</div><div class="bento-title">Timezone-aware Calendar</div><div class="bento-desc">Auto-timeboxes 25-minute study blocks in your local timezone around clubs and Google Calendar.</div></div>
      </div>
    </section>

    <section id="pricing" class="site-section">
      <div class="section-head">
        <h2 class="section-h2">Simple, honest pricing.</h2>
        <p class="hero-sub" style="margin-bottom:18px;">Start free. Upgrade when you want cloud AI &amp; live calendar sync.</p>
        <div class="seg-control"><button class="seg-btn active" id="bill-mo" onclick="setBilling('mo')">Monthly</button><button class="seg-btn" id="bill-yr" onclick="setBilling('yr')">Yearly (Save 33%)</button></div>
      </div>
      <div class="pricing-grid">
        <div class="price-card"><div><div style="font-size:14px; font-weight:600;">Calm</div><div class="price-amount">$0</div><div style="font-size:12.5px; color:var(--ink-muted);">Free forever on this device</div><ul class="price-list"><li>1–3 Focus cards &amp; “I’m drowning” mode</li><li>Rapid Inbox (List, Board, Calendar, Table)</li><li>Eisenhower Priority Matrix &amp; Voice Capture</li><li>Pomodoro ring timer &amp; .ics export</li></ul></div><button class="btn btn-secondary" style="width:100%;" onclick="openAuthModal('signup', 'Calm')">Start Free</button></div>
        <div class="price-card featured"><div><div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:14px; font-weight:600;">Gold</span><span class="tag amber">Most Popular</span></div><div class="price-amount" id="goldPrice">$6<span style="font-size:18px; color:var(--ink-muted);">/mo</span></div><div style="font-size:12.5px; color:var(--ink-muted);" id="goldBillNote">Billed monthly · Cancel anytime</div><ul class="price-list"><li>Everything in Calm</li><li>AI logical step breakdown &amp; Guide Me chat</li><li>Live Google Calendar 2-way OAuth sync</li><li>Ambient Studio (Custom wallpaper &amp; songs)</li></ul></div><button class="btn btn-gold" style="width:100%;" onclick="openAuthModal('signup', 'Gold')">Create Gold Account</button></div>
        <div class="price-card"><div><div style="font-size:14px; font-weight:600;">Scholar</div><div class="price-amount" id="scholarPrice">$12<span style="font-size:18px; color:var(--ink-muted);">/mo</span></div><div style="font-size:12.5px; color:var(--ink-muted);">For heavy semesters &amp; supporters</div><ul class="price-list"><li>Everything in Gold</li><li>Unlimited recurring clubs &amp; schedules</li><li>JSON archive &amp; priority updates</li><li>Supports student mental-health tools</li></ul></div><button class="btn btn-secondary" style="width:100%;" onclick="openAuthModal('signup', 'Scholar')">Choose Scholar</button></div>
      </div>
    </section>

    <section id="faq" class="site-section">
      <div class="section-head"><h2 class="section-h2">Frequently asked.</h2></div>
      <div class="faq-list">
        <div class="faq-item" onclick="this.classList.toggle('open')"><div class="faq-q"><span>How do I use Inch on my phone?</span><span>+</span></div><div class="faq-a">Open Inch in Safari (iOS) or Chrome (Android) and tap <strong>Share → Add to Home Screen</strong>. It installs cleanly like a native app.</div></div>
        <div class="faq-item" onclick="this.classList.toggle('open')"><div class="faq-q"><span>What does “I’m drowning” do?</span><span>+</span></div><div class="faq-a">It clears the screen to a single calm message and four tiny options (like setting a 5-minute timer or just opening the document). When you come back, Today drops down to 1 task.</div></div>
        <div class="faq-item" onclick="this.classList.toggle('open')"><div class="faq-q"><span>How does Google Calendar sync work?</span><span>+</span></div><div class="faq-a">You can export an <code>.ics</code> file anytime, or click <strong>Connect Google Cal</strong> in the top bar to view your events on the Day Timeline and push study blocks directly.</div></div>
        <div class="faq-item" onclick="this.classList.toggle('open')"><div class="faq-q"><span>Where is my data stored?</span><span>+</span></div><div class="faq-a">Everything stays privately on your device in local storage, and you can export a full JSON backup anytime in Settings.</div></div>
      </div>
    </section>

    <footer class="site-footer"><span><strong style="font-family:var(--font-serif); font-size:18px; color:var(--ink);">inch.</strong> One step is enough.</span><span>© 2026 Inch</span></footer>
  </div>

  <!-- ==================== 2. APP SHELL ==================== -->
  <div id="appShell" class="app-shell">
    <header class="topbar">
      <div class="brand"><span class="brand-wordmark">inch<span class="brand-dot">.</span></span><span class="brand-sub" id="moodHeaderLabel">One step is enough</span></div>
      <div class="topbar-actions">
        <button id="ambientBtn" class="pill-btn" onclick="openAmbientModal()" title="Cozy Ambient Mode (A)"><span id="ambientDot" class="tag-dot" style="background:var(--ink-muted);"></span><span>Ambient</span></button>
        <button id="gcalStatusBtn" class="pill-btn" onclick="handleGoogleSyncClick()"><span id="gcalStatusDot" class="tag-dot" style="background:var(--ink-muted);"></span><span id="gcalStatusText">Connect Google Cal</span></button>
        <button class="icon-btn" onclick="openCommandPalette()" title="Command Palette (⌘K)"><span class="kbd" style="border:none; background:transparent;">⌘K</span></button>
        <button class="icon-btn" onclick="toggleTheme()" title="Toggle Theme"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg></button>
        <button class="icon-btn" onclick="switchView('settings')" title="Settings"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
      </div>
    </header>

    <section id="view-today" class="view active">
      <div class="view-head stagger" style="--i:0;">
        <div><h1 class="hero-prompt">What’s the smallest thing you can do right now?</h1><p class="hero-sub">Sorted by urgency &amp; exact due time.</p></div>
        <div class="seg-control"><button class="seg-btn active" id="todaySeg-focus" onclick="setTodayMode('focus')">Focus</button><button class="seg-btn" id="todaySeg-timeline" onclick="setTodayMode('timeline')">Day Timeline</button></div>
      </div>
      <div id="todayFocusPane">
        <div id="focusStack" class="focus-stack"></div>
        <div class="today-footer stagger" style="--i:2;"><button class="drowning-trigger" onclick="openDrowningMode()">I’m drowning</button><span id="todayProgressNote" style="font-size:12.5px; color:var(--ink-muted);"></span></div>
      </div>
      <div id="todayTimelinePane" style="display:none;">
        <div class="card timeline-card stagger" style="--i:1;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <div><div style="font-size:14px; font-weight:600;" id="todayTimelineDate">Today</div><div style="font-size:12px; color:var(--ink-muted);" id="tzLabelTimeline"></div></div>
            <div style="display:flex; gap:8px;"><button class="btn btn-secondary btn-sm" onclick="autoTimeboxToday()">Auto-Timebox</button><button class="btn btn-primary btn-sm" onclick="openQuickBlockModal('16:00')">+ Block</button></div>
          </div>
          <div class="timeline-scroll" id="timelineScroll"><div class="timeline-hours" id="timelineHours"></div></div>
        </div>
      </div>
    </section>

    <section id="view-capture" class="view">
      <div class="view-head stagger" style="--i:0;">
        <div><h1 class="hero-prompt">Inbox &amp; capture.</h1><p class="hero-sub">Supports exact times like <span class="kbd">due in 5 mins</span> or <span class="kbd">at 9pm</span>.</p></div>
        <div class="seg-control"><button class="seg-btn active" id="capSeg-inbox" onclick="setCaptureMode('inbox')">Inbox</button><button class="seg-btn" id="capSeg-dump" onclick="setCaptureMode('dump')">Brain Dump</button><button class="seg-btn" id="capSeg-matrix" onclick="setCaptureMode('matrix')">Matrix</button></div>
      </div>
      <div id="inboxQuickBar" class="todoist-quickbar stagger" style="--i:1;">
        <div class="todoist-input-row">
          <input id="quickTaskInput" class="todoist-input" placeholder="Add task… e.g. AP lang RLCP prep due in 5 mins ! (press Enter)" />
          <button id="micQuickBtn" class="mic-btn" onclick="toggleMicCapture('quick')" title="Speak task (M)"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg><span id="micQuickLbl">Speak</span></button>
          <button class="btn btn-primary btn-sm" onclick="commitQuickTask()">Add</button>
        </div>
        <div id="quickLiveChips" class="todoist-live-chips" style="display:none;"></div>
      </div>
      <div id="inboxToolbar" class="inbox-toolbar stagger" style="--i:1;">
        <div class="search-pill"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><input id="inboxSearch" placeholder="Search inbox…" oninput="renderCapture()" /></div>
        <button class="pill-btn" id="displayToggleBtn" onclick="toggleDisplayPopover(event)">Display: <span id="displayLayoutLbl">List</span></button>
        <div id="displayPopover" class="display-popover" onclick="event.stopPropagation()">
          <div style="font-size:12px; font-weight:600; color:var(--ink-secondary);">Layout</div>
          <div class="layout-grid"><button class="layout-tile active" data-layout="list" onclick="setInboxLayout('list')">List</button><button class="layout-tile" data-layout="board" onclick="setInboxLayout('board')">Board</button><button class="layout-tile" data-layout="calendar" onclick="setInboxLayout('calendar')">Calendar</button><button class="layout-tile" data-layout="table" onclick="setInboxLayout('table')">Table</button></div>
          <div class="pop-row"><span>Completed tasks</span><input type="checkbox" id="optShowCompleted" onchange="inboxOpts.showCompleted=this.checked; renderCapture();" /></div>
          <div class="pop-row"><span>Grouping</span><select class="pop-select" id="optGrouping" onchange="inboxOpts.grouping=this.value; renderCapture();"><option value="date">Date</option><option value="priority">Priority</option><option value="subject">Subject</option><option value="none">None</option></select></div>
          <div class="pop-row"><span>Sorting</span><select class="pop-select" id="optSorting" onchange="inboxOpts.sorting=this.value; renderCapture();"><option value="priority">Urgency &amp; Time</option><option value="date">Due Time</option><option value="title">Title</option><option value="duration">Duration</option></select></div>
          <div class="pop-row"><span>Direction</span><select class="pop-select" id="optDirection" onchange="inboxOpts.direction=this.value; renderCapture();"><option value="asc">Ascending</option><option value="desc">Descending</option></select></div>
          <div class="pop-row"><span>Filter Date</span><select class="pop-select" id="optFilterDate" onchange="inboxOpts.filterDate=this.value; renderCapture();"><option value="all">All</option><option value="overdue">Overdue</option><option value="today">Today</option><option value="week">Next 7 days</option><option value="none">No date</option></select></div>
          <div class="pop-row"><span>Filter Priority</span><select class="pop-select" id="optFilterPrio" onchange="inboxOpts.filterPrio=this.value; renderCapture();"><option value="all">All</option><option value="urgent">P1 Urgent</option><option value="soon">P2 Soon</option><option value="later">P3 Later</option></select></div>
          <button class="btn btn-ghost btn-sm" style="width:100%; margin-top:8px;" onclick="resetDisplayOpts()">Reset all</button>
        </div>
      </div>
      <div id="dumpBox" class="dump-box stagger" style="--i:1; display:none;">
        <textarea id="dumpInput" class="dump-textarea" placeholder="Speak or type multiple tasks separated by / or new lines…"></textarea>
        <div class="dump-toolbar">
          <button id="micCaptureBtn" class="mic-btn" onclick="toggleMicCapture('dump')"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg><span id="micBtnLabel">Speak</span></button>
          <button class="btn btn-primary btn-sm" onclick="commitDump()">Add &amp; Plan</button>
        </div>
      </div>
      <div id="parsedPreview" class="list-stack" style="margin-bottom:22px;"></div>
      <div id="captureListArea"></div>
    </section>

    <section id="view-schedule" class="view">
      <div class="view-head stagger" style="--i:0;">
        <div><h1 class="hero-prompt">Your week, paced calmly.</h1><p class="hero-sub">Scheduled in your local timezone around clubs &amp; Google Calendar.</p></div>
        <div class="seg-control"><button class="seg-btn active" id="schSeg-week" onclick="setScheduleMode('week')">Week</button><button class="seg-btn" id="schSeg-clubs" onclick="setScheduleMode('clubs')">Clubs</button></div>
      </div>
      <div id="scheduleWeekPane">
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;"><button class="btn btn-secondary btn-sm" onclick="replanWeek(true)">Re-plan week</button><button class="btn btn-secondary btn-sm" onclick="pushScheduleToGoogleCalendar()">Push to Google Cal</button><button class="btn btn-primary btn-sm" onclick="exportICS()">Export .ics</button></div>
        <div id="weekGrid" class="week-grid"></div>
      </div>
      <div id="scheduleClubsPane" style="display:none;">
        <div class="card stagger" style="--i:1; margin-bottom:18px;">
          <div class="form-grid"><div class="field"><label>Activity name</label><input id="clubTitle" class="input" placeholder="e.g. Piano lessons" /></div><div class="field"><label>Start time</label><input id="clubTime" class="input" type="time" value="13:00" /></div><div class="field"><label>Duration (min)</label><input id="clubDuration" class="input" type="number" min="15" max="360" step="15" value="60" /></div></div>
          <div id="clubDays" class="day-chips"></div>
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;"><div class="swatch-row" id="clubSwatches"></div><button class="btn btn-primary btn-sm" onclick="addClub()">Add activity</button></div>
        </div>
        <div id="clubsList" class="list-stack"></div>
      </div>
    </section>

    <section id="view-reflect" class="view">
      <div class="view-head stagger" style="--i:0;"><div><h1 class="hero-prompt">Quiet momentum.</h1><p class="hero-sub">No streaks or red warnings. Just what you’ve moved forward.</p></div><button class="btn btn-primary btn-sm" onclick="openRitual()">Daily Shutdown Ritual</button></div>
      <div class="stats-grid stagger" style="--i:1;"><div class="stat-card"><div class="stat-num" id="statSteps">0</div><div style="font-size:13px; color:var(--ink-muted);">Steps completed this week</div></div><div class="stat-card"><div class="stat-num" id="statMinutes">0</div><div style="font-size:13px; color:var(--ink-muted);">Focused minutes logged</div></div><div class="stat-card"><div class="stat-num" id="statFinished">0</div><div style="font-size:13px; color:var(--ink-muted);">Assignments finished</div></div></div>
      <div class="card stagger" style="--i:2;"><div style="font-size:13px; font-weight:500; color:var(--ink-secondary);">Last 7 days</div><div id="progressBars" class="bar-chart"></div></div>
    </section>

    <section id="view-settings" class="view">
      <div class="view-head stagger" style="--i:0;">
        <div><h1 class="hero-prompt">Account &amp; preferences.</h1><p class="hero-sub" id="settingsAccountBadge">Local session</p></div>
        <button class="btn btn-secondary btn-sm" onclick="signOutToLanding()">Sign out / View Website</button>
      </div>
      <div class="card stagger" style="--i:1; display:flex; flex-direction:column; gap:20px;">
        <div class="form-grid" style="margin-bottom:0;">
          <div class="field"><label>How are you feeling right now?</label><select id="settingFeeling" class="input" onchange="updateSettings()"><option value="overwhelmed">Overwhelmed (1 card)</option><option value="behind">Behind (2 cards)</option><option value="okay">Okay (3 cards)</option><option value="motivated">Motivated (3 cards)</option></select></div>
          <div class="field"><label>Weekday start</label><input id="settingWeekdayStart" type="time" class="input" onchange="updateStudyWindow()" /></div>
          <div class="field"><label>Weekday end</label><input id="settingWeekdayEnd" type="time" class="input" onchange="updateStudyWindow()" /></div>
        </div>
        <div style="font-size:12px; color:var(--ink-muted);">Detected timezone: <strong id="settingsTzDisplay"></strong></div>
        <div style="padding-top:14px; border-top:1px solid var(--border);">
          <div style="font-size:14px; font-weight:600; margin-bottom:6px;">Google Calendar Sync</div>
          <p style="font-size:12.5px; color:var(--ink-muted); margin-bottom:12px;">Connect your Google account to see your events on the Day Timeline and push study blocks.</p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="connectGoogleOAuth()">Sign in with Google</button><button class="btn btn-secondary btn-sm" onclick="fetchGoogleCalendarEvents()">Sync Now</button><button class="btn btn-ghost btn-sm" onclick="disconnectGoogleOAuth()">Disconnect</button></div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; padding-top:12px; border-top:1px solid var(--border);"><button class="btn btn-secondary btn-sm" onclick="exportJSON()">Export backup (JSON)</button><button class="btn btn-ghost btn-sm" onclick="resetApp()" style="color:var(--amber);">Reset all data</button></div>
      </div>
    </section>
  </div>

  <nav class="nav-wrap" id="navWrap">
    <div class="nav-dock" id="navDock">
      <div class="nav-pill-bg" id="navPillBg"></div>
      <button class="nav-item active" data-view="today" onclick="switchView('today')">Today</button>
      <button class="nav-item" data-view="capture" onclick="switchView('capture')">Capture</button>
      <button class="nav-item" data-view="schedule" onclick="switchView('schedule')">Schedule</button>
      <button class="nav-item" data-view="reflect" onclick="switchView('reflect')">Reflect</button>
    </div>
  </nav>

  <!-- AI GUIDE MODAL (with Branch to Full Chat button) -->
  <div id="guideModal" class="modal-backdrop" onclick="if(event.target===this) closeGuideModal()">
    <div class="cmd-box" style="padding:24px; max-width:580px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
        <div><p style="font-size:11.5px; color:var(--accent); text-transform:uppercase; letter-spacing:0.05em;">AI Task Guide</p><h3 id="guideTitle" style="font-family:var(--font-serif); font-size:26px; font-weight:400;"></h3></div>
        <button class="btn btn-ghost btn-sm" onclick="closeGuideModal()">Close</button>
      </div>
      <div id="guideMessages" class="guide-messages"></div>
      <div id="branchChatRow" style="display:none; justify-content:flex-end; margin-bottom:10px;">
        <button class="btn btn-gold btn-sm" onclick="openFullChatFromGuide()">Continue in Full Chat →</button>
      </div>
      <div style="display:flex; gap:8px;"><input id="guideInput" class="input" placeholder="Ask a quick question…" onkeydown="if(event.key==='Enter') sendGuideFollowup()" /><button class="btn btn-primary btn-sm" onclick="sendGuideFollowup()">Ask</button></div>
    </div>
  </div>

  <!-- FULL CHATGPT-STYLE CHAT INTERFACE -->
  <div id="chatOverlay">
    <aside class="chat-sidebar">
      <button class="btn btn-primary btn-sm" style="width:100%;" onclick="startNewChat()">+ New Chat</button>
      <div style="font-size:11px; font-weight:600; color:var(--ink-muted); letter-spacing:0.05em; margin-top:6px;">SAVED CHATS</div>
      <div id="chatHistoryList" style="display:flex; flex-direction:column; gap:4px;"></div>
    </aside>
    <main class="chat-main">
      <div class="chat-topbar">
        <div style="font-weight:600; font-size:14.5px;" id="chatHeaderTitle">Inch AI Tutor</div>
        <button class="btn btn-secondary btn-sm" onclick="closeFullChat()">← Back to Inch</button>
      </div>
      <div class="chat-scroll" id="chatScroll">
        <div class="chat-thread" id="chatThread"></div>
      </div>
      <div class="chat-composer-wrap">
        <div class="chat-composer">
          <input id="chatInput" placeholder="Message Inch AI…" onkeydown="if(event.key==='Enter') sendFullChatMessage()" />
          <button class="btn btn-primary btn-sm" onclick="sendFullChatMessage()">Send</button>
        </div>
      </div>
    </main>
  </div>

  <div id="authModal" class="modal-backdrop" onclick="if(event.target===this) closeAuthModal()"><div class="cmd-box" style="padding:26px;"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;"><span style="font-family:var(--font-serif); font-size:26px;">inch<span style="color:var(--accent);">.</span></span><div class="seg-control"><button class="seg-btn active" id="authTab-signup" onclick="switchAuthTab('signup')">Create account</button><button class="seg-btn" id="authTab-signin" onclick="switchAuthTab('signin')">Sign in</button></div></div><div id="authPlanTag" style="margin-bottom:14px;"></div><div class="field" id="authNameField" style="margin-bottom:12px;"><label>Your name</label><input id="authName" class="input" placeholder="e.g. Alex" /></div><div class="field" style="margin-bottom:12px;"><label>Email</label><input id="authEmail" type="email" class="input" placeholder="you@school.edu" /></div><div class="field" style="margin-bottom:18px;"><label>Password</label><input id="authPassword" type="password" class="input" placeholder="••••••••" /></div><button class="btn btn-primary" style="width:100%;" id="authSubmitBtn" onclick="submitAuth()">Create Account &amp; Enter Inch</button></div></div>
  <div id="ambientModal" class="modal-backdrop" onclick="if(event.target===this) closeAmbientModal()"><div class="cmd-box" style="padding:24px;"><div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;"><div><p style="font-size:11.5px; color:var(--accent); text-transform:uppercase;">Ambient Studio</p><h3 style="font-family:var(--font-serif); font-size:28px; font-weight:400;">Make your space cozy.</h3></div><button class="btn btn-ghost btn-sm" onclick="disableAmbientMode()">Turn Off</button></div><div class="choice-grid" style="margin:0 0 18px;"><button class="choice-btn" onclick="activateAmbientPreset('rain')">Rainy Window<br><span style="font-size:12px; color:var(--ink-muted);">Rain on glass + soft rainfall</span></button><button class="choice-btn" onclick="activateAmbientPreset('midnight')">Midnight Study<br><span style="font-size:12px; color:var(--ink-muted);">Warm embers + brown noise</span></button><button class="choice-btn" onclick="activateAmbientPreset('dusk')">Golden Dusk<br><span style="font-size:12px; color:var(--ink-muted);">Amber twilight + calm pad</span></button><button class="choice-btn" onclick="activateAmbientPreset('custom')">Custom Space<br><span style="font-size:12px; color:var(--ink-muted);">Your own wallpaper &amp; song</span></button></div><div class="form-grid" style="margin-bottom:14px;"><div class="field"><label>Upload Wallpaper</label><input type="file" accept="image/*" class="input" style="padding-top:7px;" onchange="uploadCustomWallpaper(event)" /></div><div class="field"><label>Upload Music (MP3/WAV)</label><input type="file" accept="audio/*" class="input" style="padding-top:7px;" onchange="uploadCustomAudio(event)" /></div></div><div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding-top:10px; border-top:1px solid var(--border);"><div style="display:flex; align-items:center; gap:8px; flex:1;"><span style="font-size:12px; color:var(--ink-muted);">Volume</span><input type="range" min="0" max="1" step="0.05" value="0.35" style="flex:1;" oninput="setAmbientVolume(this.value)" /></div><button class="btn btn-primary btn-sm" onclick="closeAmbientModal()">Done</button></div></div></div>
  <div id="onboardingOverlay" class="overlay"><div class="overlay-inner"><p style="font-size:14px;color:var(--ink-muted);margin-bottom:10px;">inch<span style="color:var(--accent);">.</span></p><h1 class="hero-prompt">This planner is built for when everything feels like too much.</h1><p class="hero-sub">How are you feeling about school right now?</p><div class="choice-grid" id="onboardChoices"><button class="choice-btn selected" onclick="selectOnboardFeeling('overwhelmed',this)">Overwhelmed</button><button class="choice-btn" onclick="selectOnboardFeeling('behind',this)">Behind</button><button class="choice-btn" onclick="selectOnboardFeeling('okay',this)">Okay</button><button class="choice-btn" onclick="selectOnboardFeeling('motivated',this)">Motivated</button></div><div class="field" style="margin-bottom:20px;"><label>Your main subjects</label><input id="onboardSubjects" class="input" value="Math, English, Science, History, French"/></div><button class="btn btn-primary" style="width:100%;" onclick="finishOnboarding()">Start</button></div></div>
  <div id="drowningOverlay" class="overlay"><div class="overlay-inner" style="text-align:center;"><p style="font-size:12px;color:var(--accent);margin-bottom:10px;text-transform:uppercase;">Pause</p><h1 class="hero-prompt">It’s okay. Let’s make this as small as possible.</h1><p class="hero-sub" id="drowningActionLabel" style="margin-bottom:24px;"></p><div class="choice-grid" style="text-align:left;"><button class="choice-btn" onclick="drowningAction('open')">Just open the assignment</button><button class="choice-btn" onclick="drowningAction('sentence')">Write one messy sentence / do one problem</button><button class="choice-btn" onclick="drowningAction('timer')">Set a 5-minute timer</button><button class="choice-btn" onclick="drowningAction('stop')">I need to stop for now</button></div><button class="btn btn-secondary" onclick="closeDrowningMode(true)">Take me back when I’m ready</button></div></div>
  <div id="timerOverlay" class="overlay"><div class="overlay-inner" style="text-align:center;"><p style="font-size:12px;color:var(--accent);margin-bottom:6px;text-transform:uppercase;" id="timerModeLabel">Deep Focus</p><h2 id="timerStepTitle" style="font-family:var(--font-serif);font-size:30px;font-weight:400;"></h2><div class="timer-ring-wrap"><svg class="timer-ring-svg" width="210" height="210" viewBox="0 0 210 210"><circle class="timer-ring-bg" cx="105" cy="105" r="96"></circle><circle class="timer-ring-fg" id="timerRingFg" cx="105" cy="105" r="96" stroke-dasharray="603.19" stroke-dashoffset="0"></circle></svg><div class="timer-display" id="timerReadout">25:00</div></div><div style="display:flex;justify-content:center;gap:8px;margin-bottom:16px;flex-wrap:wrap;"><button class="pill-btn" onclick="setTimerMinutes(5,'Quick Start')">5m</button><button class="pill-btn" onclick="setTimerMinutes(25,'Pomodoro Focus')">25m</button><button class="pill-btn" onclick="setTimerMinutes(50,'Deep Work')">50m</button></div><div style="display:flex;justify-content:center;gap:10px;"><button id="timerToggleBtn" class="btn btn-primary" onclick="toggleTimer()">Start</button><button class="btn btn-secondary" onclick="closeTimer()">Close</button></div></div></div>
  <div id="blockModal" class="modal-backdrop" onclick="if(event.target===this)closeQuickBlockModal()"><div class="cmd-box" style="padding:22px;"><h3 style="font-family:var(--font-serif);font-size:26px;font-weight:400;margin-bottom:14px;">Schedule a block today</h3><div class="field" style="margin-bottom:12px;"><label>Title</label><input id="qbTitle" class="input" placeholder="Title"/></div><div class="form-grid" style="margin-bottom:14px;"><div class="field"><label>Start time</label><input id="qbTime" type="time" class="input" value="16:00"/></div><div class="field"><label>Duration (min)</label><input id="qbDur" type="number" class="input" value="25" min="10" step="5"/></div></div><div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn btn-ghost btn-sm" onclick="closeQuickBlockModal()">Cancel</button><button class="btn btn-primary btn-sm" onclick="saveQuickBlock()">Add to Today</button></div></div></div>
  <div id="ritualModal" class="modal-backdrop" onclick="if(event.target===this)closeRitual()"><div class="cmd-box" style="padding:24px;"><p style="font-size:11.5px;color:var(--accent);text-transform:uppercase;margin-bottom:6px;">Shutdown Ritual</p><h3 style="font-family:var(--font-serif);font-size:28px;font-weight:400;margin-bottom:10px;">Wrap up today cleanly.</h3><p id="ritualSummary" style="font-size:14px;color:var(--ink-secondary);margin-bottom:16px;"></p><div class="field" style="margin-bottom:16px;"><label>Reflection (optional)</label><input id="ritualNote" class="input" placeholder="One thing that went well..."/></div><div style="display:flex;justify-content:flex-end;gap:8px;"><button class="btn btn-ghost btn-sm" onclick="closeRitual()">Cancel</button><button class="btn btn-primary btn-sm" onclick="completeShutdownRitual()">Rollover &amp; Close Day</button></div></div></div>
  <div id="cmdModal" class="modal-backdrop" onclick="if(event.target===this)closeCommandPalette()"><div class="cmd-box"><input id="cmdInput" class="cmd-input" placeholder="Jump to view or run a command..." oninput="renderCmdList(this.value)"/><div id="cmdList" class="cmd-list"></div></div></div>

  <script>
    const SUBJECT_COLORS = { Math:'#A88746', English:'#8C6D5A', Science:'#4D6B53', History:'#9C6B30', French:'#6D6A8A', Other:'#8E887B' };
    const CLUB_PALETTE = ['#A88746', '#4D6B53', '#8C6D5A', '#6D6A8A', '#B57D28', '#2C4A52'];
    const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const GOOGLE_CLIENT_ID = '941381145438-d5dufr2a9m1je5ibks2bedt8v58mmba3.apps.googleusercontent.com';
    const USER_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Toronto';

    const DEFAULT_STATE = {
      signedIn: false, user: null, onboarded: false, theme: 'light', feeling: 'overwhelmed', maxTasks: 1,
      subjects: ['Math', 'English', 'Science', 'History', 'French', 'Other'],
      weekdayStart: '16:00', weekdayEnd: '20:30',
      googleAccessToken: '', ambientPreset: '', customWallpaper: '',
      tasks: [], clubs: [], schedule: [], gcalEvents: [], focusLogs: [], stepsCompletedLog: [], chats: []
    };

    let state = loadState();
    let authMode = 'signup', selectedPlan = 'Gold';
    let todayMode = 'focus', captureMode = 'inbox', scheduleMode = 'week';
    let inboxOpts = { layout:'list', showCompleted:false, grouping:'date', sorting:'priority', direction:'asc', filterDate:'all', filterPrio:'all' };
    let selectedClubDays = [2, 4], selectedClubColor = CLUB_PALETTE[0];
    let parsedDrafts = [], onboardFeeling = 'overwhelmed', draggingBlockId = null, draggingTaskId = null;
    let timerState = { taskId:null, stepId:null, seconds:1500, initial:1500, interval:null, running:false };
    let audioCtx = null, ambientGain = null, ambientNodes = [], rainAnimId = null;
    let recognition = null, isListening = false, baseText = '';
    let activeGuide = { taskId: null, stepId: null, title: '', history: [] };
    let activeChatId = null;

    function loadState() {
      try {
        const raw = localStorage.getItem('inch_v11_state') || localStorage.getItem('inch_v10_state');
        if (!raw) return structuredClone(DEFAULT_STATE);
        return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
      } catch { return structuredClone(DEFAULT_STATE); }
    }
    function saveState() { try { localStorage.setItem('inch_v11_state', JSON.stringify(state)); } catch {} }
    function uid() { return Math.random().toString(36).slice(2, 10); }
    function escapeHtml(str) { return String(str).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }
    function cleanAIText(str) { return String(str).replace(/#{1,6}\s*/g, '').replace(/\*\*/g, '').replace(/\|---+\|/g, '').trim(); }
    function showToast(msg) { const el=document.getElementById('toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('show'),2600); }

    function toISO(d) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
    function parseLocalDate(iso) { const [y,m,d] = iso.split('-').map(Number); return new Date(y, m-1, d); }
    function offsetDateISO(days) { const d=new Date(); d.setDate(d.getDate()+days); return toISO(d); }
    function nextWeekdayISO(targetDay, forceNext=false) { const d=new Date(); let diff=(targetDay-d.getDay()+7)%7; if(diff===0||forceNext)diff+=7; d.setDate(d.getDate()+diff); return toISO(d); }
    function timeToMins(t) { const[h,m]=t.split(':').map(Number); return h*60+m; }
    function minsToTime(m) { return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`; }

    function formatDueBadge(t) {
      if (t.dueAt) {
        const diffMin = Math.round((t.dueAt - Date.now()) / 60000);
        if (diffMin >= 0 && diffMin < 60) return `In ${Math.max(1, diffMin)}m`;
        if (diffMin < 0 && diffMin > -1440) return `${Math.abs(diffMin)}m ago`;
      }
      if (!t.dueDate) return '';
      const today = toISO(new Date());
      if (t.dueDate === today) return t.dueTime ? `Today ${t.dueTime}` : 'Today';
      if (t.dueDate === offsetDateISO(1)) return t.dueTime ? `Tomorrow ${t.dueTime}` : 'Tomorrow';
      return parseLocalDate(t.dueDate).toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric' });
    }

    function heroPreviewDone() { playCompletionChime(); document.getElementById('heroStepText').textContent = '✓ Nice. That one small step is all it takes.'; setTimeout(()=>{ document.getElementById('heroStepText').textContent='Draft a 2-sentence thesis identifying the rhetorical purpose'; }, 1600); }
    function heroPreviewSmaller() { document.getElementById('heroStepText').textContent = 'Just read the first paragraph of the passage and circle 1 tone word.'; }
    function setBilling(mode) { document.getElementById('bill-mo').classList.toggle('active',mode==='mo'); document.getElementById('bill-yr').classList.toggle('active',mode==='yr'); document.getElementById('goldPrice').innerHTML=mode==='mo'?'$6<span style="font-size:18px;color:var(--ink-muted);">/mo</span>':'$4<span style="font-size:18px;color:var(--ink-muted);">/mo</span>'; document.getElementById('goldBillNote').textContent=mode==='mo'?'Billed monthly · Cancel anytime':'Billed $48/year · Save 33%'; document.getElementById('scholarPrice').innerHTML=mode==='mo'?'$12<span style="font-size:18px;color:var(--ink-muted);">/mo</span>':'$8<span style="font-size:18px;color:var(--ink-muted);">/mo</span>'; }
    function openAuthModal(mode='signup',plan='Gold'){authMode=mode;selectedPlan=plan;switchAuthTab(mode);document.getElementById('authModal').classList.add('active');}
    function closeAuthModal(){document.getElementById('authModal').classList.remove('active');}
    function switchAuthTab(mode){authMode=mode;document.getElementById('authTab-signup').classList.toggle('active',mode==='signup');document.getElementById('authTab-signin').classList.toggle('active',mode==='signin');document.getElementById('authNameField').style.display=mode==='signup'?'block':'none';document.getElementById('authPlanTag').innerHTML=mode==='signup'?`<span class="tag amber">Selected Plan: ${selectedPlan}</span>`:'';document.getElementById('authSubmitBtn').textContent=mode==='signup'?'Create Account & Enter Inch':'Sign In';}
    function submitAuth(){const email=document.getElementById('authEmail').value.trim();const name=document.getElementById('authName').value.trim()||(email?email.split('@')[0]:'Student');if(!email)return showToast('Enter your email address.');state.signedIn=true;state.user={name,email,plan:selectedPlan};saveState();closeAuthModal();enterApp();showToast(`Welcome, ${name}.`);}
    function enterAppPreview(){state.signedIn=true;if(!state.user)state.user={name:'Guest',email:'local@device',plan:'Calm'};saveState();enterApp();}
    function enterApp(){document.getElementById('landingView').style.display='none';document.getElementById('appShell').style.display='block';document.getElementById('navWrap').style.display='block';requestAnimationFrame(()=>positionNavPill(document.querySelector('.nav-item.active')));if(!state.onboarded)document.getElementById('onboardingOverlay').classList.add('active');else renderToday();}
    function signOutToLanding(){state.signedIn=false;saveState();document.getElementById('appShell').style.display='none';document.getElementById('navWrap').style.display='none';document.getElementById('landingView').style.display='block';window.scrollTo(0,0);}

    function playCompletionChime(){try{const ctx=audioCtx||(new(window.AudioContext||window.webkitAudioContext)());audioCtx=ctx;const now=ctx.currentTime;[523.25,659.25].forEach((freq,idx)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(freq,now+idx*0.08);gain.gain.setValueAtTime(0.001,now+idx*0.08);gain.gain.exponentialRampToValueAtTime(0.06,now+idx*0.08+0.02);gain.gain.exponentialRampToValueAtTime(0.0001,now+idx*0.08+0.45);osc.connect(gain);gain.connect(ctx.destination);osc.start(now+idx*0.08);osc.stop(now+idx*0.08+0.5);});}catch{}}
    function applyTheme(){document.documentElement.setAttribute('data-theme',state.theme||'light');}
    function toggleTheme(){state.theme=state.theme==='light'?'dark':'light';saveState();applyTheme();}
    function positionNavPill(btn){const pill=document.getElementById('navPillBg');if(!pill||!btn)return;pill.style.width=`${btn.offsetWidth}px`;pill.style.transform=`translateX(${btn.offsetLeft-5}px)`;}
    function switchView(name){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(`view-${name}`).classList.add('active');let activeBtn=null;document.querySelectorAll('.nav-item').forEach(b=>{const m=b.dataset.view===name;b.classList.toggle('active',m);if(m)activeBtn=b;});if(activeBtn)positionNavPill(activeBtn);if(name==='today')renderToday();if(name==='capture')renderCapture();if(name==='schedule')renderSchedule();if(name==='reflect')renderReflect();if(name==='settings')renderSettings();}

    // Ambient Mode
    function openAmbientModal(){document.getElementById('ambientModal').classList.add('active');}
    function closeAmbientModal(){document.getElementById('ambientModal').classList.remove('active');}
    function stopAmbientAudio(){ambientNodes.forEach(n=>{try{n.stop();}catch{}});ambientNodes=[];document.getElementById('customAudioPlayer').pause();}
    function startRainCanvas(){const canvas=document.getElementById('rainCanvas'),ctx=canvas.getContext('2d');function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}resize();window.addEventListener('resize',resize);const drops=Array.from({length:170},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,len:16+Math.random()*24,speed:9+Math.random()*8,op:0.25+Math.random()*0.45}));function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(235,228,210,0.75)';ctx.lineWidth=1.2;drops.forEach(d=>{ctx.globalAlpha=d.op;ctx.beginPath();ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-2,d.y+d.len);ctx.stroke();d.y+=d.speed;d.x-=0.9;if(d.y>canvas.height){d.y=-25;d.x=Math.random()*canvas.width;}});rainAnimId=requestAnimationFrame(draw);}cancelAnimationFrame(rainAnimId);draw();}
    function playAmbientSynth(type){stopAmbientAudio();audioCtx=audioCtx||(new(window.AudioContext||window.webkitAudioContext)());ambientGain=audioCtx.createGain();ambientGain.gain.value=0.35;ambientGain.connect(audioCtx.destination);if(type==='rain'||type==='midnight'){const buf=audioCtx.createBuffer(1,audioCtx.sampleRate*2,audioCtx.sampleRate),data=buf.getChannelData(0);let last=0;for(let i=0;i<data.length;i++){const w=Math.random()*2-1;if(type==='midnight'){data[i]=(last+0.02*w)/1.02;last=data[i];data[i]*=2.4;}else data[i]=w*0.14;}const src=audioCtx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(ambientGain);src.start();ambientNodes.push(src);}else if(type==='dusk'){[174.61,220,261.63,329.63].forEach(f=>{const osc=audioCtx.createOscillator(),g=audioCtx.createGain();osc.type='sine';osc.frequency.value=f;g.gain.value=0.05;osc.connect(g);g.connect(ambientGain);osc.start();ambientNodes.push(osc);});}}
    function activateAmbientPreset(preset){state.ambientPreset=preset;const layer=document.getElementById('ambientLayer');document.body.classList.add('ambient-on');document.body.classList.toggle('ambient-rain',preset==='rain');cancelAnimationFrame(rainAnimId);if(preset==='rain'){layer.style.backgroundImage='linear-gradient(135deg,#18222c 0%,#0b0f15 100%)';startRainCanvas();playAmbientSynth('rain');}else if(preset==='midnight'){layer.style.backgroundImage='radial-gradient(circle at 20% 80%,#452914 0%,#120d0b 65%,#08080a 100%)';playAmbientSynth('midnight');}else if(preset==='dusk'){layer.style.backgroundImage='linear-gradient(160deg,#473020 0%,#1f1826 55%,#0c0c10 100%)';playAmbientSynth('dusk');}else if(preset==='custom'){if(state.customWallpaper)layer.style.backgroundImage=`url(${state.customWallpaper})`;const a=document.getElementById('customAudioPlayer');if(a.src){stopAmbientAudio();a.play().catch(()=>{});}}document.getElementById('ambientBtn').classList.add('connected');document.getElementById('ambientDot').style.background='var(--accent)';saveState();showToast('Ambient Mode active.');}
    function disableAmbientMode(){state.ambientPreset='';document.body.classList.remove('ambient-on','ambient-rain');cancelAnimationFrame(rainAnimId);stopAmbientAudio();document.getElementById('ambientBtn').classList.remove('connected');document.getElementById('ambientDot').style.background='var(--ink-muted)';saveState();closeAmbientModal();}
    function uploadCustomWallpaper(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{state.customWallpaper=r.result;activateAmbientPreset('custom');};r.readAsDataURL(f);}
    function uploadCustomAudio(e){const f=e.target.files[0];if(!f)return;const a=document.getElementById('customAudioPlayer');a.src=URL.createObjectURL(f);stopAmbientAudio();a.volume=0.35;a.play();document.body.classList.add('ambient-on');document.getElementById('ambientBtn').classList.add('connected');showToast(`Playing ${f.name}`);}
    function setAmbientVolume(v){if(ambientGain)ambientGain.gain.value=Number(v);document.getElementById('customAudioPlayer').volume=Number(v);}

    // Fast, Medium-Length, Clean AI Calls
    async function callOpenRouter(messages) {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'openrouter/free', messages, temperature: 0.4, max_tokens: 350 })
      });
      if (!res.ok) throw new Error(`AI proxy ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error.message || 'AI error');
      return cleanAIText(data.choices?.[0]?.message?.content || '');
    }

    async function enrichTaskWithAI(taskId) {
      const task = state.tasks.find(t => t.id === taskId); if (!task) return;
      try {
        const prompt = `Break down this student task into 3 concrete, logical steps (no generic advice). Task: "${task.title}" (${task.subject}). Return ONLY a JSON array of 3 short strings.`;
        const reply = await callOpenRouter([{ role: 'user', content: prompt }]);
        const match = reply.match(/\[[\s\S]*\]/);
        if (match) {
          const steps = JSON.parse(match[0]);
          if (Array.isArray(steps) && steps.length) {
            task.steps = steps.map(s => ({ id: uid(), text: String(s), done: false }));
            saveState(); renderToday();
            if (document.getElementById('view-capture').classList.contains('active')) renderCapture();
            showToast('AI logical steps ready.');
          }
        }
      } catch {}
    }

    async function openTaskGuide(taskId, stepId) {
      const task = state.tasks.find(t => t.id === taskId), step = task?.steps.find(s => s.id === stepId);
      if (!task) return;
      activeGuide = { taskId, stepId, title: task.title, history: [] };
      document.getElementById('guideTitle').textContent = task.title;
      document.getElementById('branchChatRow').style.display = 'none';
      document.getElementById('guideMessages').innerHTML = `<div class="guide-msg ai">Thinking…</div>`;
      document.getElementById('guideModal').classList.add('active');
      try {
        const sys = `You are a calm, concise student tutor. Keep responses medium length (around 100-140 words). Write in clean plain text with simple numbered steps. Do NOT use markdown symbols like ###, **, or tables.`;
        const userMsg = `Assignment: "${task.title}" (${task.subject}).\nCurrent step: "${step ? step.text : task.title}".\nExplain clearly how to do this step right now.`;
        activeGuide.history = [{ role: 'system', content: sys }, { role: 'user', content: userMsg }];
        const reply = await callOpenRouter(activeGuide.history);
        activeGuide.history.push({ role: 'assistant', content: reply });
        renderGuideMessages();
        document.getElementById('branchChatRow').style.display = 'flex';
      } catch {
        document.getElementById('guideMessages').innerHTML = `<div class="guide-msg ai">Our AI tutor is taking a quick breather—try again in a moment.</div>`;
      }
    }
    function renderGuideMessages(){const box=document.getElementById('guideMessages');box.innerHTML=activeGuide.history.filter(m=>m.role!=='system').map((m,i)=>(i===0&&m.role==='user')?'':`<div class="guide-msg ${m.role==='user'?'user':'ai'}">${escapeHtml(m.content)}</div>`).join('');box.scrollTop=box.scrollHeight;}
    async function sendGuideFollowup(){const input=document.getElementById('guideInput'),txt=input.value.trim();if(!txt)return;input.value='';activeGuide.history.push({role:'user',content:txt});renderGuideMessages();try{const reply=await callOpenRouter(activeGuide.history);activeGuide.history.push({role:'assistant',content:reply});renderGuideMessages();}catch{showToast('AI tutor is busy—try again in a moment.');}}
    function closeGuideModal(){document.getElementById('guideModal').classList.remove('active');}

    // FULL CHATGPT-STYLE CHAT WITH SAVED HISTORY
    function openFullChatFromGuide() {
      closeGuideModal();
      const chat = { id: uid(), title: activeGuide.title || 'Study Chat', messages: [...activeGuide.history] };
      state.chats.unshift(chat);
      activeChatId = chat.id;
      saveState();
      renderChatSidebar();
      renderChatThread();
      document.getElementById('chatOverlay').classList.add('active');
      setTimeout(() => document.getElementById('chatInput').focus(), 60);
    }
    function startNewChat() {
      const chat = { id: uid(), title: 'New Study Chat', messages: [{ role: 'system', content: 'You are a calm, concise student tutor. Keep responses medium length (100-150 words) in clean plain text without ### or ** symbols.' }] };
      state.chats.unshift(chat);
      activeChatId = chat.id;
      saveState();
      renderChatSidebar();
      renderChatThread();
    }
    function selectChat(id) { activeChatId = id; renderChatSidebar(); renderChatThread(); }
    function closeFullChat() { document.getElementById('chatOverlay').classList.remove('active'); }
    function renderChatSidebar() {
      document.getElementById('chatHistoryList').innerHTML = state.chats.map(c => `
        <button class="chat-hist-item ${c.id===activeChatId?'active':''}" onclick="selectChat('${c.id}')">${escapeHtml(c.title)}</button>
      `).join('');
    }
    function renderChatThread() {
      const chat = state.chats.find(c => c.id === activeChatId);
      if (!chat) return;
      document.getElementById('chatHeaderTitle').textContent = chat.title;
      const thread = document.getElementById('chatThread');
      thread.innerHTML = chat.messages.filter(m => m.role !== 'system').map((m, i) => {
        if (i === 0 && m.role === 'user' && m.content.startsWith('Assignment:')) return '';
        return `<div class="chat-bubble ${m.role==='user'?'user':'ai'}">${escapeHtml(m.content)}</div>`;
      }).join('') || `<div style="color:var(--ink-muted); font-size:14px;">Ask anything about your assignment…</div>`;
      const scroll = document.getElementById('chatScroll');
      scroll.scrollTop = scroll.scrollHeight;
    }
    async function sendFullChatMessage() {
      const input = document.getElementById('chatInput'), txt = input.value.trim();
      if (!txt) return;
      const chat = state.chats.find(c => c.id === activeChatId); if (!chat) return;
      input.value = '';
      if (chat.title === 'New Study Chat') chat.title = txt.slice(0, 28);
      chat.messages.push({ role: 'user', content: txt });
      saveState(); renderChatSidebar(); renderChatThread();
      try {
        const reply = await callOpenRouter(chat.messages);
        chat.messages.push({ role: 'assistant', content: reply });
        saveState(); renderChatThread();
      } catch { showToast('AI tutor is busy—try again in a moment.'); }
    }

    // Time-sensitive parser
    function parseDumpLine(line) {
      let text=line.trim(); if(!text)return null;
      let priority='soon', recurring='', dueDate='', dueTime='', dueAt=null; const now=Date.now();
      if(/\!|urgent|asap|\bp1\b/i.test(text)){priority='urgent';text=text.replace(/\!|urgent|asap|\bp1\b/gi,'').trim();}
      else if(/\bp3\b|later/i.test(text)){priority='later';text=text.replace(/\bp3\b/gi,'').trim();}
      if(/\bdaily\b/i.test(text)){recurring='daily';text=text.replace(/\bdaily\b/gi,'').trim();}
      else if(/\bweekly\b/i.test(text)){recurring='weekly';text=text.replace(/\bweekly\b/gi,'').trim();}
      const relMatch=text.match(/\b(?:due\s+)?in\s+(\d+)\s*(m|min|mins|minute|minutes|h|hr|hrs|hour|hours)\b/i);
      if(relMatch){const val=Number(relMatch[1]);const ms=/h/i.test(relMatch[2])?val*3600000:val*60000;const target=new Date(now+ms);dueAt=target.getTime();dueDate=toISO(target);dueTime=`${String(target.getHours()).padStart(2,'0')}:${String(target.getMinutes()).padStart(2,'0')}`;priority='urgent';text=text.replace(relMatch[0],'').trim();}
      const clockMatch=text.match(/\b(?:at|by)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/i);
      if(clockMatch&&!dueAt){let hr=Number(clockMatch[1]),min=Number(clockMatch[2]||0);const ap=(clockMatch[3]||'').toLowerCase();if(ap==='pm'&&hr<12)hr+=12;if(ap==='am'&&hr===12)hr=0;dueTime=`${String(hr).padStart(2,'0')}:${String(min).padStart(2,'0')}`;text=text.replace(clockMatch[0],'').trim();}
      let estMinutes=25; const dur=text.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours|m|min|mins|minutes)\b/i);
      if(dur){estMinutes=/h/i.test(dur[2])?Math.round(parseFloat(dur[1])*60):Math.round(parseFloat(dur[1]));text=text.replace(dur[0],'').trim();}
      if(!dueDate){if(/\btoday\b/i.test(text)){dueDate=toISO(new Date());text=text.replace(/\b(due\s*)?today\b/gi,'').trim();}else if(/\b(tomorrow|tmrw)\b/i.test(text)){dueDate=offsetDateISO(1);text=text.replace(/\b(due\s*)?(tomorrow|tmrw)\b/gi,'').trim();}else{const wd=text.match(/\b(?:due\s*)?(next\s+)?(sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(?:day|nesday|rsday|urday)?\b/i);if(wd){const map={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6};const dNum=map[wd[2].toLowerCase().slice(0,3)];if(dNum!==undefined){dueDate=nextWeekdayISO(dNum,Boolean(wd[1]));text=text.replace(wd[0],'').trim();}}}}
      if(!dueDate&&dueTime)dueDate=toISO(new Date());
      if(dueDate&&!dueAt){const dt=parseLocalDate(dueDate);if(dueTime){const[hh,mm]=dueTime.split(':').map(Number);dt.setHours(hh,mm,0,0);}else dt.setHours(23,59,0,0);dueAt=dt.getTime();}
      let subject='Other'; const aliases={Math:/\b(math|calc|algebra|geometry|stats)\b/i,English:/\b(english|eng|lang|rlcp|essay|lit)\b/i,Science:/\b(science|bio|biology|chem|physics|lab)\b/i,History:/\b(history|hist|apush)\b/i,French:/\b(french|fr)\b/i};
      for(const[s,rx]of Object.entries(aliases))if(rx.test(text)){subject=s;break;}
      if(dueAt){const hoursLeft=(dueAt-now)/3600000;if(hoursLeft<=24)priority='urgent';else if(hoursLeft>96&&priority!=='urgent')priority='later';}
      text=text.replace(/\bdue\b/gi,'').replace(/\s{2,}/g,' ').trim()||line.trim();
      return {id:uid(),title:text,subject,dueDate,dueTime,dueAt,priority,estMinutes,recurring};
    }
    function sortByUrgencyAndTime(a,b){const prioRank={urgent:0,soon:1,later:2};if(a.dueAt&&b.dueAt){const diff=a.dueAt-b.dueAt;if(Math.abs(diff)>1000)return diff;}if(a.dueAt&&!b.dueAt)return -1;if(!a.dueAt&&b.dueAt)return 1;return prioRank[a.priority]-prioRank[b.priority];}

    function selectOnboardFeeling(f,btn){onboardFeeling=f;document.querySelectorAll('#onboardChoices .choice-btn').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected');}
    function finishOnboarding(){state.onboarded=true;state.feeling=onboardFeeling;state.maxTasks=onboardFeeling==='overwhelmed'?1:(onboardFeeling==='behind'?2:3);const list=document.getElementById('onboardSubjects').value.split(',').map(s=>s.trim()).filter(Boolean);if(list.length)state.subjects=[...new Set([...list,'Other'])];replanWeek(false);saveState();document.getElementById('onboardingOverlay').classList.remove('active');switchView('today');}

    function toggleMicCapture(target='quick'){const SpeechRec=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SpeechRec)return showToast('Voice capture requires Chrome, Edge, or Safari.');if(isListening){stopMicCapture();return;}recognition=new SpeechRec();recognition.continuous=target==='dump';recognition.interimResults=true;recognition.lang='en-US';const inputEl=target==='quick'?document.getElementById('quickTaskInput'):document.getElementById('dumpInput');baseText=inputEl.value.trim();if(baseText)baseText+=target==='dump'?'\n':' ';recognition.onstart=()=>{isListening=true;if(target==='quick'){document.getElementById('micQuickBtn').classList.add('listening');document.getElementById('micQuickLbl').textContent='Listening…';}else{document.getElementById('micCaptureBtn').classList.add('listening');document.getElementById('micBtnLabel').textContent='Listening…';}};recognition.onresult=(ev)=>{let t='';for(let i=0;i<ev.results.length;i++)t+=ev.results[i][0].transcript;t=t.replace(/\bslash\b/gi,'/').replace(/\bnext task\b/gi,'\n');inputEl.value=baseText+t.trim();inputEl.dispatchEvent(new Event('input'));};recognition.onerror=()=>stopMicCapture();recognition.onend=()=>stopMicCapture();recognition.start();}
    function stopMicCapture(){isListening=false;if(recognition){try{recognition.stop();}catch{}recognition=null;}document.getElementById('micQuickBtn')?.classList.remove('listening');document.getElementById('micCaptureBtn')?.classList.remove('listening');const ql=document.getElementById('micQuickLbl');if(ql)ql.textContent='Speak';const dl=document.getElementById('micBtnLabel');if(dl)dl.textContent='Speak';}

    function generateMicroSteps(title,subject){const low=title.toLowerCase();if(/essay|paper|report|write/.test(low))return[{id:uid(),text:`Create an outline for "${title}" with 3 bullet points`,done:false},{id:uid(),text:'Draft your thesis and topic sentences',done:false},{id:uid(),text:'Write the opening paragraph without editing',done:false}];if(/quiz|test|exam|study|prep|review|rlcp|ap/.test(low))return[{id:uid(),text:`List the key concepts/rubric criteria for "${title}"`,done:false},{id:uid(),text:'Work through 2 practice questions or passages timed',done:false},{id:uid(),text:'Review mistakes and note what to drill next',done:false}];return[{id:uid(),text:`Define the first concrete output needed for "${title}"`,done:false},{id:uid(),text:'Complete the first section or 2 problems',done:false},{id:uid(),text:'Review and wrap up final details',done:false}];}
    function createTaskObj({title,subject,dueDate,dueTime,dueAt,priority,estMinutes,recurring}){return{id:uid(),title,subject:subject||'Other',dueDate:dueDate||'',dueTime:dueTime||'',dueAt:dueAt||null,priority:priority||'soon',estMinutes:estMinutes||25,actualMinutes:0,recurring:recurring||'',steps:generateMicroSteps(title,subject||'Other'),hiddenUntil:0,completedAt:null,createdAt:Date.now()};}

    const quickInput=document.getElementById('quickTaskInput');
    quickInput.addEventListener('input',()=>{const val=quickInput.value.trim(),chips=document.getElementById('quickLiveChips');if(!val){chips.style.display='none';return;}const p=parseDumpLine(val);chips.style.display='flex';chips.innerHTML=`<span class="tag"><span class="tag-dot" style="background:${SUBJECT_COLORS[p.subject]||'#8E887B'};"></span>${p.subject}</span>${p.dueAt?`<span class="tag amber">${formatDueBadge(p)}</span>`:''}<span class="tag">${p.priority==='urgent'?'P1':(p.priority==='soon'?'P2':'P3')}</span><span class="tag">${p.estMinutes}m</span>`;});
    quickInput.addEventListener('keydown',(e)=>{if(e.key==='Enter'){e.preventDefault();commitQuickTask();}});

    function commitQuickTask(){stopMicCapture();const val=quickInput.value.trim();if(!val)return showToast('Type or speak a task first.');const t=createTaskObj(parseDumpLine(val));state.tasks.unshift(t);quickInput.value='';document.getElementById('quickLiveChips').style.display='none';replanWeek(false);saveState();renderCapture();showToast('Synced across Inch.');enrichTaskWithAI(t.id);}
    document.getElementById('dumpInput').addEventListener('input',(e)=>{parsedDrafts=e.target.value.split(/\n|\/|;/).map(parseDumpLine).filter(Boolean);renderParsedPreview();});
    function renderParsedPreview(){document.getElementById('parsedPreview').innerHTML=parsedDrafts.map((item,idx)=>`<div class="row-card stagger" style="--i:${idx};"><input style="border:none;background:transparent;font-size:14.5px;font-weight:500;outline:none;flex:1;min-width:180px;" value="${escapeHtml(item.title)}" onchange="parsedDrafts[${idx}].title=this.value"/><div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;"><select class="mini-select" onchange="parsedDrafts[${idx}].subject=this.value">${state.subjects.map(s=>`<option value="${s}" ${s===item.subject?'selected':''}>${s}</option>`).join('')}</select><select class="mini-select" onchange="parsedDrafts[${idx}].priority=this.value"><option value="urgent" ${item.priority==='urgent'?'selected':''}>Urgent</option><option value="soon" ${item.priority==='soon'?'selected':''}>Soon</option><option value="later" ${item.priority==='later'?'selected':''}>Later</option></select><input type="date" class="mini-select" value="${item.dueDate}" onchange="parsedDrafts[${idx}].dueDate=this.value"/></div></div>`).join('');}
    function commitDump(){stopMicCapture();if(!parsedDrafts.length)return showToast('Speak or type at least one task first.');parsedDrafts.forEach(d=>{const t=createTaskObj(d);state.tasks.push(t);enrichTaskWithAI(t.id);});document.getElementById('dumpInput').value='';parsedDrafts=[];renderParsedPreview();replanWeek(false);saveState();setCaptureMode('inbox');showToast('Added & synced.');}

    function toggleDisplayPopover(e){e.stopPropagation();document.getElementById('displayPopover').classList.toggle('open');}
    document.addEventListener('click',()=>document.getElementById('displayPopover')?.classList.remove('open'));
    function setInboxLayout(l){inboxOpts.layout=l;document.getElementById('displayLayoutLbl').textContent=l.charAt(0).toUpperCase()+l.slice(1);document.querySelectorAll('.layout-tile').forEach(b=>b.classList.toggle('active',b.dataset.layout===l));renderCapture();}
    function resetDisplayOpts(){inboxOpts={layout:'list',showCompleted:false,grouping:'date',sorting:'priority',direction:'asc',filterDate:'all',filterPrio:'all'};document.getElementById('optShowCompleted').checked=false;document.getElementById('optGrouping').value='date';document.getElementById('optSorting').value='priority';document.getElementById('optDirection').value='asc';document.getElementById('optFilterDate').value='all';document.getElementById('optFilterPrio').value='all';setInboxLayout('list');}
    function rescheduleOverdueToToday(){const today=toISO(new Date());state.tasks.forEach(t=>{if(!t.completedAt&&t.dueDate&&t.dueDate<today){t.dueDate=today;t.dueAt=null;}});replanWeek(false);saveState();renderCapture();showToast('Overdue tasks moved to Today.');}
    function setCaptureMode(m){captureMode=m;['inbox','dump','matrix'].forEach(k=>document.getElementById(`capSeg-${k}`).classList.toggle('active',k===m));document.getElementById('inboxQuickBar').style.display=m==='inbox'?'block':'none';document.getElementById('inboxToolbar').style.display=m==='inbox'?'flex':'none';document.getElementById('dumpBox').style.display=m==='dump'?'block':'none';document.getElementById('parsedPreview').style.display=m==='dump'?'flex':'none';renderCapture();}
    function toggleTaskDone(taskId){playCompletionChime();const t=state.tasks.find(x=>x.id===taskId);if(!t)return;t.completedAt=t.completedAt?null:Date.now();if(t.completedAt){t.steps.forEach(s=>s.done=true);state.stepsCompletedLog.push(Date.now());if(t.recurring)state.tasks.push(createTaskObj({...t,dueDate:t.recurring==='daily'?offsetDateISO(1):offsetDateISO(7)}));}replanWeek(false);saveState();renderCapture();}
    function cycleTaskPriority(taskId){const t=state.tasks.find(x=>x.id===taskId);if(!t)return;const order=['urgent','soon','later'];t.priority=order[(order.indexOf(t.priority)+1)%3];replanWeek(false);saveState();renderCapture();}
    function focusTaskNow(taskId){const t=state.tasks.find(x=>x.id===taskId);if(!t)return;t.hiddenUntil=0;t.priority='urgent';saveState();switchView('today');setTodayMode('focus');}
    function addTaskToBucket(groupKey){const title=prompt(`New task for ${groupKey}:`);if(!title||!title.trim())return;const parsed=parseDumpLine(title.trim());if(groupKey==='Today')parsed.dueDate=toISO(new Date());else if(groupKey==='Tomorrow')parsed.dueDate=offsetDateISO(1);else if(groupKey==='P1 Urgent')parsed.priority='urgent';else if(groupKey==='P2 Soon')parsed.priority='soon';else if(groupKey==='P3 Later')parsed.priority='later';const t=createTaskObj(parsed);state.tasks.unshift(t);enrichTaskWithAI(t.id);replanWeek(false);saveState();renderCapture();}
    function dropTaskOnBucket(e,groupKey){e.preventDefault();const t=state.tasks.find(x=>x.id===draggingTaskId);if(!t)return;if(groupKey==='Today'){t.dueDate=toISO(new Date());t.dueAt=null;}else if(groupKey==='Tomorrow'){t.dueDate=offsetDateISO(1);t.dueAt=null;}else if(groupKey==='No date'){t.dueDate='';t.dueAt=null;}else if(groupKey==='P1 Urgent')t.priority='urgent';else if(groupKey==='P2 Soon')t.priority='soon';else if(groupKey==='P3 Later')t.priority='later';draggingTaskId=null;replanWeek(false);saveState();renderCapture();}

    function getFilteredSortedTasks(){const q=(document.getElementById('inboxSearch')?.value||'').toLowerCase(),today=toISO(new Date()),week=offsetDateISO(7);let list=state.tasks.filter(t=>inboxOpts.showCompleted?true:!t.completedAt);if(q)list=list.filter(t=>t.title.toLowerCase().includes(q)||t.subject.toLowerCase().includes(q));if(inboxOpts.filterDate==='overdue')list=list.filter(t=>t.dueDate&&t.dueDate<today);if(inboxOpts.filterDate==='today')list=list.filter(t=>t.dueDate===today);if(inboxOpts.filterDate==='week')list=list.filter(t=>t.dueDate&&t.dueDate<=week);if(inboxOpts.filterDate==='none')list=list.filter(t=>!t.dueDate);if(inboxOpts.filterPrio!=='all')list=list.filter(t=>t.priority===inboxOpts.filterPrio);const dir=inboxOpts.direction==='asc'?1:-1;list.sort((a,b)=>{if(inboxOpts.sorting==='priority')return sortByUrgencyAndTime(a,b)*dir;if(inboxOpts.sorting==='date')return((a.dueAt||9e15)-(b.dueAt||9e15))*dir;if(inboxOpts.sorting==='title')return a.title.localeCompare(b.title)*dir;if(inboxOpts.sorting==='duration')return((a.estMinutes||25)-(b.estMinutes||25))*dir;return 0;});return list;}
    function groupTasks(list){const today=toISO(new Date()),tmrw=offsetDateISO(1);if(inboxOpts.grouping==='none')return{'All Tasks':list};const groups={};list.forEach(t=>{let k='Other';if(inboxOpts.grouping==='date'){if(!t.dueDate)k='No date';else if(t.dueDate<today)k='Overdue';else if(t.dueDate===today)k='Today';else if(t.dueDate===tmrw)k='Tomorrow';else k=formatFriendlyDate(t.dueDate);}else if(inboxOpts.grouping==='priority')k=t.priority==='urgent'?'P1 Urgent':(t.priority==='soon'?'P2 Soon':'P3 Later');else if(inboxOpts.grouping==='subject')k=t.subject||'Other';if(!groups[k])groups[k]=[];groups[k].push(t);});return groups;}
    function renderTaskRowHTML(t,idx){const badge=formatDueBadge(t);return`<div class="todoist-row stagger" style="--i:${idx};" id="trow-${t.id}"><div class="todoist-row-main"><div class="todoist-left"><button class="todoist-circle p-${t.priority}" onclick="toggleTaskDone('${t.id}')"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></button><div style="min-width:0;flex:1;"><div class="todoist-title" style="${t.completedAt?'text-decoration:line-through;color:var(--ink-muted);':''}">${escapeHtml(t.title)}</div><div class="todoist-meta"><span class="tag"><span class="tag-dot" style="background:${SUBJECT_COLORS[t.subject]||'#8E887B'};"></span>${escapeHtml(t.subject)}</span>${badge?`<span class="tag amber">${badge}</span>`:''}${t.recurring?`<span class="tag sage">↻ ${t.recurring}</span>`:''}<button class="tag" onclick="cycleTaskPriority('${t.id}')">${t.priority==='urgent'?'P1':(t.priority==='soon'?'P2':'P3')}</button><span style="font-size:11.5px;color:var(--ink-muted);">${t.estMinutes||25}m</span></div></div></div><div class="todoist-actions"><button class="btn btn-ghost btn-sm" onclick="openTaskGuide('${t.id}','${t.steps[0]?.id||''}')">Guide</button><button class="btn btn-ghost btn-sm" onclick="document.getElementById('subs-${t.id}').classList.toggle('open')">Steps</button>${!t.completedAt?`<button class="btn btn-ghost btn-sm" onclick="focusTaskNow('${t.id}')">Today</button>`:''}<button class="btn btn-ghost btn-sm" onclick="state.tasks=state.tasks.filter(x=>x.id!=='${t.id}');replanWeek(false);saveState();renderCapture();">×</button></div></div><div id="subs-${t.id}" class="todoist-substeps">${t.steps.map(s=>`<div style="font-size:12.5px;color:var(--ink-secondary);${s.done?'text-decoration:line-through;opacity:0.5;':''}">• ${escapeHtml(s.text)}</div>`).join('')}<button class="btn btn-ghost btn-sm" style="align-self:flex-start;padding:0;" onclick="enrichTaskWithAI('${t.id}')">↻ Re-break with AI</button></div></div>`;}

    function renderCapture(){
      const area=document.getElementById('captureListArea');if(captureMode==='dump'){area.innerHTML='';return;}
      if(captureMode==='matrix'){const open=state.tasks.filter(t=>!t.completedAt);const quads=[{title:'Do First',sub:'Urgent & Important',items:open.filter(t=>t.priority==='urgent')},{title:'Schedule',sub:'Important, Not Urgent',items:open.filter(t=>t.priority==='soon')},{title:'Quick Wins',sub:'15 minutes or less',items:open.filter(t=>(t.estMinutes||25)<=15&&t.priority==='later')},{title:'Backlog',sub:'Later / Low pressure',items:open.filter(t=>t.priority==='later'&&(t.estMinutes||25)>15)}];area.innerHTML=`<div class="matrix-grid">${quads.map((q,qi)=>`<div class="matrix-quad stagger" style="--i:${qi};"><div style="display:flex;justify-content:space-between;font-weight:600;font-size:13.5px;margin-bottom:3px;"><span>${q.title}</span><span class="tag">${q.items.length}</span></div><div style="font-size:12px;color:var(--ink-muted);margin-bottom:12px;">${q.sub}</div><div class="list-stack">${q.items.map(t=>`<div class="row-card" style="padding:10px 12px;"><span style="font-size:13px;font-weight:500;">${escapeHtml(t.title)}</span><span class="tag">${t.estMinutes||25}m</span></div>`).join('')||`<span style="font-size:12px;color:var(--ink-muted);">Clear</span>`}</div></div>`).join('')}</div>`;return;}
      const list=getFilteredSortedTasks();
      if(inboxOpts.layout==='table'){area.innerHTML=`<div class="task-table-wrap stagger" style="--i:0;"><table class="task-table"><thead><tr><th>Done</th><th>Task</th><th>Subject</th><th>Due</th><th>Priority</th><th>Est</th></tr></thead><tbody>${list.map(t=>`<tr><td><button class="todoist-circle p-${t.priority}" onclick="toggleTaskDone('${t.id}')"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></button></td><td style="font-weight:500;">${escapeHtml(t.title)}</td><td><span class="tag">${escapeHtml(t.subject)}</span></td><td>${formatDueBadge(t)||'—'}</td><td><button class="tag" onclick="cycleTaskPriority('${t.id}')">${t.priority==='urgent'?'P1':(t.priority==='soon'?'P2':'P3')}</button></td><td>${t.estMinutes||25}m</td></tr>`).join('')||`<tr><td colspan="6" style="color:var(--ink-muted);">No matching tasks.</td></tr>`}</tbody></table></div>`;return;}
      if(inboxOpts.layout==='calendar'){const cols=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);const iso=toISO(d);const dayTasks=list.filter(t=>t.dueDate===iso);cols.push(`<div class="day-col ${i===0?'today':''}"><div style="display:flex;justify-content:space-between;padding-bottom:6px;border-bottom:1px solid var(--border);"><span style="font-weight:600;font-size:13px;">${i===0?'Today':DAY_NAMES[d.getDay()]}</span><span style="font-size:11px;color:var(--ink-muted);">${d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span></div>${dayTasks.map(t=>`<div class="block-card" style="border-left-color:${SUBJECT_COLORS[t.subject]||'#A88746'};"><div style="font-size:12.5px;font-weight:500;">${escapeHtml(t.title)}</div></div>`).join('')||`<span style="font-size:12px;color:var(--ink-muted);">No tasks due</span>`}</div>`);}area.innerHTML=`<div class="week-grid">${cols.join('')}</div>`;return;}
      const groups=groupTasks(list);
      if(inboxOpts.layout==='board'){const entries=Object.entries(groups);if(!entries.length){area.innerHTML=`<div style="font-size:13.5px;color:var(--ink-muted);">Your inbox is clear.</div>`;return;}area.innerHTML=`<div class="board-grid">${entries.map(([g,items])=>`<div class="board-col" ondragover="event.preventDefault()" ondrop="dropTaskOnBucket(event,'${escapeHtml(g)}')"><div style="display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:13px;"><span>${escapeHtml(g)} <span style="color:var(--ink-muted);font-weight:400;">${items.length}</span></span>${g==='Overdue'?`<button style="font-size:11.5px;color:var(--accent);" onclick="rescheduleOverdueToToday()">Reschedule</button>`:''}</div>${items.map(t=>`<div class="board-card" draggable="true" ondragstart="draggingTaskId='${t.id}'"><div style="display:flex;align-items:flex-start;gap:8px;"><button class="todoist-circle p-${t.priority}" onclick="toggleTaskDone('${t.id}')"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></button><div style="font-size:13px;font-weight:500;">${escapeHtml(t.title)}</div></div><div style="display:flex;gap:5px;margin-top:7px;flex-wrap:wrap;"><span class="tag">${escapeHtml(t.subject)}</span>${t.dueTime?`<span class="tag amber">${formatDueBadge(t)}</span>`:''}</div></div>`).join('')}<button class="board-add-btn" onclick="addTaskToBucket('${escapeHtml(g)}')">+ Add task</button></div>`).join('')}</div>`;return;}
      const entries=Object.entries(groups);if(!entries.length){area.innerHTML=`<div style="font-size:13.5px;color:var(--ink-muted);padding:8px 2px;">Your inbox is clear. Type or speak a task above.</div>`;return;}
      let idxC=0;area.innerHTML=entries.map(([g,items])=>`<div style="margin-bottom:14px;"><div class="group-header"><span>${escapeHtml(g)} · ${items.length}</span>${g==='Overdue'?`<button style="font-size:12px;color:var(--accent);font-weight:500;" onclick="rescheduleOverdueToToday()">Reschedule to Today</button>`:''}</div><div class="list-stack">${items.map(t=>renderTaskRowHTML(t,idxC++)).join('')}</div></div>`).join('');
    }

    function setTodayMode(mode){todayMode=mode;document.getElementById('todaySeg-focus').classList.toggle('active',mode==='focus');document.getElementById('todaySeg-timeline').classList.toggle('active',mode==='timeline');document.getElementById('todayFocusPane').style.display=mode==='focus'?'block':'none';document.getElementById('todayTimelinePane').style.display=mode==='timeline'?'block':'none';if(mode==='timeline')renderTodayTimeline();else renderToday();}
    function renderToday(){
      const moodMap={overwhelmed:'Gentle mode · 1 step at a time',behind:'Steady mode',okay:'One step is enough',motivated:'Focused mode'};
      document.getElementById('moodHeaderLabel').textContent=moodMap[state.feeling]||'One step is enough'; updateGoogleStatusUI();
      const now=Date.now(),activeTasks=state.tasks.filter(t=>!t.completedAt&&(!t.hiddenUntil||t.hiddenUntil<now)&&t.steps.some(s=>!s.done)).sort(sortByUrgencyAndTime).slice(0,state.maxTasks);
      const stack=document.getElementById('focusStack');
      if(!activeTasks.length){stack.innerHTML=`<div class="card stagger" style="--i:1;text-align:center;padding:48px 24px;"><p style="font-family:var(--font-serif);font-size:30px;margin-bottom:6px;">Your slate is clear.</p><p style="font-size:14px;color:var(--ink-muted);margin-bottom:20px;">Add tasks in your Inbox or speak what’s on your mind.</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="switchView('capture')">Open Inbox</button><button class="btn btn-secondary btn-sm" onclick="switchView('capture');setTimeout(()=>toggleMicCapture('quick'),150);">Speak a task</button></div></div>`;}
      else{stack.innerHTML=activeTasks.map((task,idx)=>{const step=task.steps.find(s=>!s.done),color=SUBJECT_COLORS[task.subject]||SUBJECT_COLORS.Other,dueBadge=formatDueBadge(task);return`<div class="card focus-card stagger" style="--i:${idx+1};" id="card-${task.id}"><div class="card-meta"><div style="display:flex;gap:7px;flex-wrap:wrap;"><span class="tag"><span class="tag-dot" style="background:${color};"></span>${escapeHtml(task.subject)}</span>${dueBadge?`<span class="tag amber">Due ${dueBadge}</span>`:''}${task.recurring?`<span class="tag sage">↻ ${task.recurring}</span>`:''}</div><div style="display:flex;gap:4px;"><button class="btn btn-secondary btn-sm" onclick="openTaskGuide('${task.id}','${step.id}')">Guide me</button><button class="btn btn-ghost btn-sm" onclick="openTimer('${task.id}','${step.id}')">Focus 25m</button></div></div><div class="step-title">${escapeHtml(step.text)}</div><div class="task-parent">Part of: ${escapeHtml(task.title)}</div><div class="card-actions"><button class="btn btn-primary" onclick="completeStep('${task.id}','${step.id}')"><svg class="check-svg" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg> Done</button><button class="btn btn-secondary" onclick="makeStepSmaller('${task.id}','${step.id}')">Too hard</button><button class="btn btn-ghost" onclick="skipTask('${task.id}')">Skip</button></div></div>`;}).join('');}
      const weekSteps=state.stepsCompletedLog.filter(ts=>ts>Date.now()-7*86400000).length;
      document.getElementById('todayProgressNote').textContent=weekSteps?`${weekSteps} steps moved forward this week`:'';
      if(todayMode==='timeline')renderTodayTimeline();
    }
    function completeStep(taskId,stepId){playCompletionChime();const card=document.getElementById(`card-${taskId}`);if(card)card.classList.add('completing');setTimeout(()=>{const task=state.tasks.find(t=>t.id===taskId);if(!task)return;const step=task.steps.find(s=>s.id===stepId);if(step)step.done=true;state.stepsCompletedLog.push(Date.now());if(task.steps.every(s=>s.done)){task.completedAt=Date.now();if(task.recurring){state.tasks.push(createTaskObj({...task,dueDate:task.recurring==='daily'?offsetDateISO(1):offsetDateISO(7)}));showToast(`Finished! Next ${task.recurring} queued.`);}else showToast('Assignment finished.');replanWeek(false);}else showToast('One step done.');saveState();renderToday();},340);}
    function makeStepSmaller(taskId,stepId){const card=document.getElementById(`card-${taskId}`),task=state.tasks.find(t=>t.id===taskId),step=task?.steps.find(s=>s.id===stepId);if(!step)return;const opts=[`Just open the materials for "${task.title}" and read the first 2 lines`,'Write down a single bullet point—zero pressure','Set a 2-minute timer and do only the very first part'];step.text=opts.find(o=>o!==step.text)||opts[0];saveState();if(card){card.classList.add('shrinking');card.querySelector('.step-title').textContent=step.text;setTimeout(()=>card.classList.remove('shrinking'),450);}showToast('Made it smaller.');}
    function skipTask(taskId){const t=state.tasks.find(x=>x.id===taskId);if(t){t.hiddenUntil=Date.now()+6*3600000;saveState();renderToday();showToast('Tucked away for 6 hours.');}}

    function renderTodayTimeline(){const todayISO=toISO(new Date());document.getElementById('todayTimelineDate').textContent=new Date().toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});document.getElementById('tzLabelTimeline').textContent=`Timezone: ${USER_TZ} · Click hour to schedule`;const container=document.getElementById('timelineHours');let html='';for(let h=7;h<=22;h++){const top=(h-7)*60,label=`${String(h).padStart(2,'0')}:00`;html+=`<div class="hour-row" style="top:${top}px;" onclick="openQuickBlockModal('${label}')" ondragover="event.preventDefault()" ondrop="dropBlockOnHour(event,'${label}')"><div class="hour-label">${label}</div></div>`;}const now=new Date(),nowM=now.getHours()*60+now.getMinutes();if(nowM>=7*60&&nowM<=23*60)html+=`<div class="now-line" style="top:${nowM-7*60}px;"></div>`;state.schedule.filter(b=>b.date===todayISO).forEach(b=>{const startM=timeToMins(b.startTime);if(startM<7*60||startM>22*60)return;html+=`<div class="cal-event" draggable="true" ondragstart="draggingBlockId='${b.id}'" style="top:${startM-7*60}px;height:${Math.max(28,b.duration)}px;border-left-color:${b.color};"><div class="cal-event-top"><span class="cal-event-title">${escapeHtml(b.title)}</span><button style="font-size:12px;color:var(--ink-muted);" onclick="event.stopPropagation();removeScheduleBlock('${b.id}')">×</button></div><div class="cal-event-meta">${b.startTime} · ${b.duration}m</div></div>`;});(state.gcalEvents||[]).filter(e=>e.date===todayISO).forEach(ev=>{const startM=timeToMins(ev.startTime);if(startM<7*60||startM>22*60)return;html+=`<div class="cal-event gcal-synced" style="top:${startM-7*60}px;height:${Math.max(28,ev.duration)}px;"><div class="cal-event-top"><span class="cal-event-title">${escapeHtml(ev.title)}</span><span class="tag" style="font-size:10px;padding:1px 6px;">GCal</span></div><div class="cal-event-meta">${ev.startTime} · ${ev.duration}m</div></div>`;});container.innerHTML=html;const scrollEl=document.getElementById('timelineScroll');if(scrollEl&&!scrollEl.dataset.scrolled){scrollEl.scrollTop=Math.max(0,(now.getHours()-8)*60);scrollEl.dataset.scrolled='1';}}
    function dropBlockOnHour(e,newTime){e.preventDefault();const b=state.schedule.find(x=>x.id===draggingBlockId);if(b){b.startTime=newTime;saveState();renderTodayTimeline();showToast(`Moved to ${newTime}`);}draggingBlockId=null;}
    function removeScheduleBlock(id){state.schedule=state.schedule.filter(x=>x.id!==id);saveState();renderTodayTimeline();}
    function openQuickBlockModal(t){document.getElementById('qbTime').value=t||'16:00';document.getElementById('qbTitle').value='';document.getElementById('blockModal').classList.add('active');}
    function closeQuickBlockModal(){document.getElementById('blockModal').classList.remove('active');}
    function saveQuickBlock(){const title=document.getElementById('qbTitle').value.trim()||'Focused Study';state.schedule.push({id:uid(),date:toISO(new Date()),startTime:document.getElementById('qbTime').value||'16:00',duration:Number(document.getElementById('qbDur').value)||25,title,subject:'Timebox',color:'#A88746',isClub:false,stepText:title});saveState();closeQuickBlockModal();renderTodayTimeline();showToast('Scheduled on Today.');}
    function autoTimeboxToday(){const todayISO=toISO(new Date());state.schedule=state.schedule.filter(b=>b.date!==todayISO||b.isClub);const dow=new Date().getDay(),busy=[];state.clubs.forEach(c=>{if(c.days.includes(dow))busy.push([timeToMins(c.startTime),timeToMins(c.startTime)+Number(c.duration)]);});(state.gcalEvents||[]).filter(e=>e.date===todayISO).forEach(e=>busy.push([timeToMins(e.startTime),timeToMins(e.startTime)+e.duration]));const now=new Date();let cursor=Math.ceil(Math.max(now.getHours()*60+30,timeToMins(state.weekdayStart||'16:00'))/15)*15;state.tasks.filter(t=>!t.completedAt).sort(sortByUrgencyAndTime).slice(0,4).forEach(t=>{while(busy.some(([bs,be])=>!(cursor+25<=bs||cursor>=be))&&cursor+25<=21*60)cursor+=15;if(cursor+25<=21*60){state.schedule.push({id:uid(),date:todayISO,startTime:minsToTime(cursor),duration:25,title:t.title,subject:t.subject,color:SUBJECT_COLORS[t.subject]||'#A88746',isClub:false,stepText:t.title});busy.push([cursor,cursor+25]);cursor+=35;}});saveState();renderTodayTimeline();showToast('Auto-timeboxed Today.');}

    function setScheduleMode(m){scheduleMode=m;document.getElementById('schSeg-week').classList.toggle('active',m==='week');document.getElementById('schSeg-clubs').classList.toggle('active',m==='clubs');document.getElementById('scheduleWeekPane').style.display=m==='week'?'block':'none';document.getElementById('scheduleClubsPane').style.display=m==='clubs'?'block':'none';renderSchedule();}
    function renderSchedule(){if(scheduleMode==='week')renderPlan();else renderClubs();}
    function replanWeek(notify=true){const blocks=[],queue=[];state.tasks.filter(t=>!t.completedAt).sort(sortByUrgencyAndTime).forEach(t=>{let rem=t.estMinutes||25;while(rem>0){const chunk=Math.min(25,rem);queue.push({title:t.title,subject:t.subject,duration:chunk,color:SUBJECT_COLORS[t.subject]||'#A88746',stepText:(t.steps.find(s=>!s.done)||{}).text||t.title});rem-=chunk;}});let qi=0;for(let off=0;off<7;off++){const d=new Date();d.setDate(d.getDate()+off);const iso=toISO(d),dow=d.getDay(),busy=[];state.clubs.forEach(c=>{if(c.days.includes(dow)){busy.push([timeToMins(c.startTime),timeToMins(c.startTime)+Number(c.duration)]);blocks.push({id:uid(),date:iso,startTime:c.startTime,duration:Number(c.duration),title:c.title,subject:'Activity',color:c.color,isClub:true,stepText:'Recurring'});}});(state.gcalEvents||[]).filter(e=>e.date===iso).forEach(e=>busy.push([timeToMins(e.startTime),timeToMins(e.startTime)+e.duration]));let cursor=(dow===0||dow===6)?timeToMins('10:00'):timeToMins(state.weekdayStart||'16:00');if(off===0){const n=new Date();cursor=Math.max(cursor,Math.ceil((n.getHours()*60+n.getMinutes()+10)/15)*15);}const endWin=(dow===0||dow===6)?timeToMins('18:00'):timeToMins(state.weekdayEnd||'20:30');let placed=0;while(qi<queue.length&&cursor+25<=endWin&&placed<4){const item=queue[qi],conflict=busy.find(([bs,be])=>!(cursor+item.duration<=bs||cursor>=be));if(conflict){cursor=conflict[1]+10;continue;}blocks.push({id:uid(),date:iso,startTime:minsToTime(cursor),duration:item.duration,title:item.title,subject:item.subject,color:item.color,isClub:false,stepText:item.stepText});busy.push([cursor,cursor+item.duration]);cursor+=item.duration+10;qi++;placed++;}}state.schedule=blocks;saveState();if(notify){renderPlan();showToast('Week re-planned.');}}
    function gcalUrlForBlock(b){const s=b.date.replace(/-/g,'')+'T'+b.startTime.replace(':','')+'00',e=b.date.replace(/-/g,'')+'T'+minsToTime(timeToMins(b.startTime)+b.duration).replace(':','')+'00';return`https://calendar.google.com/calendar/render?${new URLSearchParams({action:'TEMPLATE',text:`${b.title} (${b.subject})`,dates:`${s}/${e}`,ctz:USER_TZ,details:b.stepText})}`;}
    function renderPlan(){const cols=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);const iso=toISO(d);const dayBlocks=state.schedule.filter(b=>b.date===iso).sort((a,b)=>a.startTime.localeCompare(b.startTime));cols.push(`<div class="day-col stagger ${i===0?'today':''}" style="--i:${i};"><div style="display:flex;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--border);"><span style="font-weight:600;font-size:13.5px;">${i===0?'Today':DAY_NAMES[d.getDay()]}</span><span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">${d.toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span></div>${dayBlocks.map(b=>`<div class="block-card" style="border-left-color:${b.color};"><div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">${b.startTime} · ${b.duration}m</div><div style="font-size:13px;font-weight:500;">${escapeHtml(b.title)}</div><a class="gcal-link" href="${gcalUrlForBlock(b)}" target="_blank" rel="noopener">+ Google Cal</a></div>`).join('')||`<div style="font-size:12px;color:var(--ink-muted);padding:10px 0;">Open space</div>`}</div>`);}document.getElementById('weekGrid').innerHTML=cols.join('');}
    function exportICS(){const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Inch//EN'];state.schedule.forEach(b=>{const s=b.date.replace(/-/g,'')+'T'+b.startTime.replace(':','')+'00',e=b.date.replace(/-/g,'')+'T'+minsToTime(timeToMins(b.startTime)+b.duration).replace(':','')+'00';lines.push('BEGIN:VEVENT',`UID:${b.id}@inch`,`DTSTART;TZID=${USER_TZ}:${s}`,`DTEND;TZID=${USER_TZ}:${e}`,`SUMMARY:${b.title}`,'END:VEVENT');});lines.push('END:VCALENDAR');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar'}));a.download='inch-week.ics';a.click();}
    function renderClubControls(){document.getElementById('clubDays').innerHTML=DAY_NAMES.map((d,i)=>`<button class="chip-toggle ${selectedClubDays.includes(i)?'selected':''}" onclick="selectedClubDays=selectedClubDays.includes(${i})?selectedClubDays.filter(x=>x!==${i}):[...selectedClubDays,${i}];renderClubControls()">${d}</button>`).join('');document.getElementById('clubSwatches').innerHTML=CLUB_PALETTE.map(c=>`<button class="swatch ${selectedClubColor===c?'selected':''}" style="background:${c};" onclick="selectedClubColor='${c}';renderClubControls()"></button>`).join('');}
    function addClub(){const title=document.getElementById('clubTitle').value.trim();if(!title||!selectedClubDays.length)return showToast('Enter a name and days.');state.clubs.push({id:uid(),title,days:[...selectedClubDays],startTime:document.getElementById('clubTime').value||'13:00',duration:Number(document.getElementById('clubDuration').value)||60,color:selectedClubColor});document.getElementById('clubTitle').value='';replanWeek(false);saveState();renderClubs();showToast('Activity added.');}
    function renderClubs(){renderClubControls();document.getElementById('clubsList').innerHTML=state.clubs.map((c,i)=>`<div class="row-card stagger" style="--i:${i};"><div><div style="font-weight:500;">${escapeHtml(c.title)}</div><div style="font-size:12px;color:var(--ink-muted);">${c.days.map(d=>DAY_NAMES[d]).join(', ')} · ${c.startTime} (${c.duration}m)</div></div><button class="btn btn-ghost btn-sm" onclick="state.clubs=state.clubs.filter(x=>x.id!=='${c.id}');replanWeek(false);saveState();renderClubs();">Remove</button></div>`).join('')||`<div style="font-size:13px;color:var(--ink-muted);">No recurring activities yet.</div>`;}

    function renderReflect(){document.getElementById('statSteps').textContent=state.stepsCompletedLog.filter(ts=>ts>Date.now()-7*86400000).length;document.getElementById('statMinutes').textContent=state.focusLogs.reduce((a,l)=>a+l.minutes,0);document.getElementById('statFinished').textContent=state.tasks.filter(t=>t.completedAt).length;const counts=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const iso=toISO(d);counts.push({l:DAY_NAMES[d.getDay()].slice(0,2),c:state.stepsCompletedLog.filter(ts=>toISO(new Date(ts))===iso).length});}const maxC=Math.max(1,...counts.map(x=>x.c));document.getElementById('progressBars').innerHTML=counts.map(x=>`<div class="bar-col"><div class="bar-fill" style="height:4%;" data-target="${Math.max(6,Math.round(x.c/maxC*100))}%"></div><div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted);">${x.l}</div></div>`).join('');requestAnimationFrame(()=>document.querySelectorAll('.bar-fill').forEach(b=>b.style.height=b.dataset.target));}
    function openDrowningMode(){const active=state.tasks.find(t=>!t.completedAt&&t.steps.some(s=>!s.done));document.getElementById('drowningActionLabel').textContent=active?`Current focus: ${active.title}`:'Take a breath.';document.getElementById('drowningOverlay').classList.add('active');}
    function drowningAction(type){if(type==='timer'){document.getElementById('drowningOverlay').classList.remove('active');openTimer(null,null,5,'Gentle 5m');}else showToast('Even tiny steps count.');}
    function closeDrowningMode(reduce){if(reduce){state.maxTasks=1;saveState();}document.getElementById('drowningOverlay').classList.remove('active');renderToday();}
    function openTimer(taskId,stepId,mins=25,label='Pomodoro Focus'){const task=state.tasks.find(t=>t.id===taskId),step=task?.steps.find(s=>s.id===stepId);timerState.taskId=taskId;timerState.stepId=stepId;document.getElementById('timerStepTitle').textContent=step?step.text:(task?task.title:'Deep Focus');setTimerMinutes(mins,label);document.getElementById('timerOverlay').classList.add('active');}
    function setTimerMinutes(mins,label){clearInterval(timerState.interval);timerState.running=false;timerState.seconds=mins*60;timerState.initial=mins*60;if(label)document.getElementById('timerModeLabel').textContent=label;document.getElementById('timerToggleBtn').textContent='Start';updateTimerReadout();}
    function updateTimerReadout(){document.getElementById('timerReadout').textContent=`${String(Math.floor(timerState.seconds/60)).padStart(2,'0')}:${String(timerState.seconds%60).padStart(2,'0')}`;document.getElementById('timerRingFg').style.strokeDashoffset=603.19*(timerState.initial?(1-timerState.seconds/timerState.initial):0);}
    function toggleTimer(){const btn=document.getElementById('timerToggleBtn');if(timerState.running){clearInterval(timerState.interval);timerState.running=false;btn.textContent='Resume';return;}timerState.running=true;btn.textContent='Pause';timerState.interval=setInterval(()=>{timerState.seconds--;updateTimerReadout();if(timerState.seconds<=0){clearInterval(timerState.interval);timerState.running=false;btn.textContent='Done';playCompletionChime();const logged=Math.round(timerState.initial/60);state.focusLogs.push({date:toISO(new Date()),minutes:logged,taskId:timerState.taskId});const task=state.tasks.find(t=>t.id===timerState.taskId);if(task)task.actualMinutes=(task.actualMinutes||0)+logged;saveState();showToast(`Logged ${logged} focus minutes.`);}},1000);}
    function closeTimer(){clearInterval(timerState.interval);timerState.running=false;document.getElementById('timerOverlay').classList.remove('active');}

    function updateGoogleStatusUI(){const btn=document.getElementById('gcalStatusBtn'),dot=document.getElementById('gcalStatusDot'),txt=document.getElementById('gcalStatusText');if(state.googleAccessToken){btn.classList.add('connected');dot.style.background='var(--accent)';txt.textContent='Google Cal Synced';}else{btn.classList.remove('connected');dot.style.background='var(--ink-muted)';txt.textContent='Connect Google Cal';}}
    function handleGoogleSyncClick(){if(state.googleAccessToken)fetchGoogleCalendarEvents();else connectGoogleOAuth();}
    function connectGoogleOAuth(){if(location.protocol==='file:')return showToast('Google OAuth works on your live site.');if(!window.google?.accounts?.oauth2)return showToast('Google script loading—try again.');google.accounts.oauth2.initTokenClient({client_id:GOOGLE_CLIENT_ID,scope:'https://www.googleapis.com/auth/calendar.events',callback:(r)=>{if(r.error)return showToast('Sign-in cancelled.');state.googleAccessToken=r.access_token;saveState();updateGoogleStatusUI();fetchGoogleCalendarEvents();}}).requestAccessToken({prompt:'consent'});}
    function disconnectGoogleOAuth(){state.googleAccessToken='';state.gcalEvents=[];saveState();updateGoogleStatusUI();showToast('Disconnected.');}
    async function fetchGoogleCalendarEvents(){if(!state.googleAccessToken)return connectGoogleOAuth();try{const s=new Date();s.setHours(0,0,0,0);const e=new Date();e.setDate(e.getDate()+7);const res=await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${s.toISOString()}&timeMax=${e.toISOString()}&singleEvents=true&orderBy=startTime`,{headers:{Authorization:`Bearer ${state.googleAccessToken}`}});if(res.status===401){state.googleAccessToken='';saveState();updateGoogleStatusUI();return showToast('Session expired—sign in again.');}const data=await res.json();state.gcalEvents=(data.items||[]).filter(x=>x.start?.dateTime).map(x=>{const st=new Date(x.start.dateTime),en=new Date(x.end.dateTime);return{id:x.id,title:x.summary||'Busy',date:toISO(st),startTime:`${String(st.getHours()).padStart(2,'0')}:${String(st.getMinutes()).padStart(2,'0')}`,duration:Math.max(15,Math.round((en-st)/60000))};});saveState();if(todayMode==='timeline')renderTodayTimeline();showToast(`Synced ${state.gcalEvents.length} events.`);}catch{showToast('Could not reach Google Calendar.');}}
    async function pushScheduleToGoogleCalendar(){if(!state.googleAccessToken)return showToast('Connect Google Cal first or use Export .ics.');const todayISO=toISO(new Date());for(const b of state.schedule.filter(x=>x.date>=todayISO&&!x.isClub).slice(0,10)){const start=new Date(`${b.date}T${b.startTime}:00`),end=new Date(start.getTime()+b.duration*60000);await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events',{method:'POST',headers:{Authorization:`Bearer ${state.googleAccessToken}`,'Content-Type':'application/json'},body:JSON.stringify({summary:`${b.title} (${b.subject})`,description:`Inch: ${b.stepText}`,start:{dateTime:start.toISOString(),timeZone:USER_TZ},end:{dateTime:end.toISOString(),timeZone:USER_TZ}})});}showToast('Pushed study blocks to Google Calendar.');}

    function renderSettings(){document.getElementById('settingsAccountBadge').textContent=state.user?`${state.user.name} (${state.user.email}) · ${state.user.plan} Plan`:'Local session';document.getElementById('settingsTzDisplay').textContent=USER_TZ;document.getElementById('settingFeeling').value=state.feeling;document.getElementById('settingWeekdayStart').value=state.weekdayStart;document.getElementById('settingWeekdayEnd').value=state.weekdayEnd;}
    function updateSettings(){state.feeling=document.getElementById('settingFeeling').value;state.maxTasks=state.feeling==='overwhelmed'?1:(state.feeling==='behind'?2:3);saveState();showToast('Updated.');}
    function updateStudyWindow(){state.weekdayStart=document.getElementById('settingWeekdayStart').value;state.weekdayEnd=document.getElementById('settingWeekdayEnd').value;replanWeek(false);saveState();showToast('Study hours updated.');}
    function exportJSON(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='inch-backup.json';a.click();}
    function resetApp(){if(confirm('Reset all Inch data?')){localStorage.removeItem('inch_v11_state');location.reload();}}

    function openRitual(){const todaySteps=state.stepsCompletedLog.filter(ts=>toISO(new Date(ts))===toISO(new Date())).length;document.getElementById('ritualSummary').textContent=`You completed ${todaySteps} small steps today. Remaining blocks will roll over cleanly to tomorrow.`;document.getElementById('ritualModal').classList.add('active');}
    function closeRitual(){document.getElementById('ritualModal').classList.remove('active');}
    function completeShutdownRitual(){const tmrw=offsetDateISO(1),today=toISO(new Date());state.schedule.forEach(b=>{if(b.date===today&&!b.isClub)b.date=tmrw;});saveState();closeRitual();showToast('Day wrapped up. Rest well.');}

    const COMMANDS=[{label:'Today · Focus',action:()=>{switchView('today');setTodayMode('focus');}},{label:'Today · Day Timeline',action:()=>{switchView('today');setTodayMode('timeline');}},{label:'Capture · Inbox List (Q)',action:()=>{switchView('capture');setCaptureMode('inbox');setInboxLayout('list');}},{label:'Capture · Board View',action:()=>{switchView('capture');setCaptureMode('inbox');setInboxLayout('board');}},{label:'Capture · Speak with Mic (M)',action:()=>{switchView('capture');setCaptureMode('inbox');setTimeout(()=>toggleMicCapture('quick'),120);}},{label:'Open Ambient Studio (A)',action:()=>openAmbientModal()},{label:'Schedule · Week Plan',action:()=>{switchView('schedule');setScheduleMode('week');}},{label:'Reflect · Progress & Ritual',action:()=>switchView('reflect')},{label:'Toggle Theme',action:()=>toggleTheme()}];
    function openCommandPalette(){document.getElementById('cmdModal').classList.add('active');document.getElementById('cmdInput').value='';renderCmdList('');setTimeout(()=>document.getElementById('cmdInput').focus(),40);}
    function closeCommandPalette(){document.getElementById('cmdModal').classList.remove('active');}
    function renderCmdList(q){const filtered=COMMANDS.filter(c=>c.label.toLowerCase().includes(q.toLowerCase()));document.getElementById('cmdList').innerHTML=filtered.map(c=>`<button class="cmd-item" onclick="COMMANDS[${COMMANDS.indexOf(c)}].action();closeCommandPalette();"><span>${c.label}</span><span class="kbd">↵</span></button>`).join('');}

    document.addEventListener('keydown',(e)=>{if(!state.signedIn)return;if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommandPalette();}if(!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){if(e.key.toLowerCase()==='m'){e.preventDefault();switchView('capture');setCaptureMode('inbox');setTimeout(()=>toggleMicCapture('quick'),120);}if(e.key.toLowerCase()==='q'){e.preventDefault();switchView('capture');setCaptureMode('inbox');setTimeout(()=>quickInput.focus(),80);}if(e.key.toLowerCase()==='a'){e.preventDefault();openAmbientModal();}}if(e.key==='Escape'){closeCommandPalette();closeQuickBlockModal();closeRitual();closeAmbientModal();closeAuthModal();closeGuideModal();closeFullChat();stopMicCapture();}});
    window.addEventListener('resize',()=>positionNavPill(document.querySelector('.nav-item.active')));

    applyTheme();
    if(state.ambientPreset){
      const layer=document.getElementById('ambientLayer');
      if(state.ambientPreset==='custom'&&state.customWallpaper){layer.style.backgroundImage=`url(${state.customWallpaper})`;document.body.classList.add('ambient-on');}
      else if(state.ambientPreset!=='custom'){layer.style.backgroundImage=state.ambientPreset==='rain'?'linear-gradient(135deg,#18222c 0%,#0b0f15 100%)':(state.ambientPreset==='midnight'?'radial-gradient(circle at 20% 80%,#452914 0%,#120d0b 65%,#08080a 100%)':'linear-gradient(160deg,#473020 0%,#1f1826 55%,#0c0c10 100%)');document.body.classList.add('ambient-on');if(state.ambientPreset==='rain'){document.body.classList.add('ambient-rain');startRainCanvas();}}
      document.getElementById('ambientBtn').classList.add('connected');document.getElementById('ambientDot').style.background='var(--accent)';
    }
    if(state.signedIn) enterApp();
  </script>
</body>
</html>
