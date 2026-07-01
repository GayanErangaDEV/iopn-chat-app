<script setup>
import { RouterView } from "vue-router";
</script>

<style>
/* ── Reset & Base Styles ── */
*,
*::before,
*::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

:root {
    --night: #080d18;
    --deep: #0d1425;
    --surface: #111d35;
    --lift: #172240;
    --rim: #1e2f52;
    --muted: #3b537a;
    --soft: #6b88b5;
    --text: #e8edf5;
    --dim: #8a9fc0;
    --accent: #3d9eff;
    --accent2: #1a7fe0;
    --sent-a: #1a6fd4;
    --sent-b: #1255a8;
    --recv: #172240;
    --green: #22c55e;
    --danger: #f43f5e;
    --radius: 20px;
    --font: "Inter", "Segoe UI", sans-serif;
}

body {
    background: var(--night);
    font-family: var(--font);
    height: 100vh;
    overflow: hidden;
    color: var(--text);
}

.load-note {
    text-align: center;
    color: var(--muted);
    font-size: 13px;
    margin-top: 20px;
}
</style>
