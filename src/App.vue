<template>
  <div class="app">
    <header class="navbar">
      <h1 class="brand">My Apps</h1>
      <nav class="menu">
        <RouterLink to="/weather" class="link" active-class="active">Weather</RouterLink>
        <RouterLink to="/todo" class="link" active-class="active">Todo</RouterLink>
      </nav>
    </header>

    <main class="container">
      <RouterView />
    </main>

    <footer class="footer">© {{ year }} – Demo Vue Router + Axios</footer>
  </div>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style>
:root {
  --bg: #0b1220;
  --card: #0f172a;
  --muted: #94a3b8;
  --text: #e5e7eb;
  --primary: #60a5fa;
  --danger: #ef4444;
  --success: #22c55e;
  --ring: rgba(96,165,250,.5);
}
* { box-sizing: border-box; }
html, body, #app { height: 100%; }
body { margin: 0; background: radial-gradient(1200px 800px at 20% -10%, #1f2937 0%, #0b1220 40%, #0b1220 100%); color: var(--text); font-family: Inter, system-ui, Arial, sans-serif; }
.app { min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }

.navbar { display:flex; align-items:center; justify-content:space-between; padding: 16px 24px; border-bottom: 1px solid rgba(255,255,255,.06); backdrop-filter: blur(6px); position: sticky; top: 0; background: rgba(11,18,32,.4); }
.brand { margin:0; font-weight: 700; letter-spacing: .3px; }
.menu { display:flex; gap:12px; }
.link { color: var(--muted); text-decoration: none; padding:8px 12px; border-radius: 10px; transition: .2s; }
.link:hover { color: #fff; background: rgba(255,255,255,.06); }
.active { color: #fff; background: rgba(255,255,255,.1); }

.container { padding: 24px; display:grid; place-items:center; }
.footer { color: var(--muted); padding: 16px 24px; text-align:center; border-top: 1px solid rgba(255,255,255,.06); background: rgba(11,18,32,.4); }

.card { width: 100%; max-width: 860px; background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.12); border-radius: 24px; padding: 20px; box-shadow: 0 20px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.08); backdrop-filter: blur(10px); }
</style>
