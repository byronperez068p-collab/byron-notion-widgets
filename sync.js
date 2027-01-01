const SB_URL = 'https://fkotejukxltnhghkhxpd.supabase.co';
const SB_KEY = 'sb_publishable_Rj77om0VeJISochwjT0NBA_HorpwbHR';

async function cloudLoad(key, fallback) {
  try {
    const res = await fetch(`${SB_URL}/rest/v1/widgets_kv?key=eq.${encodeURIComponent(key)}&select=value`, {
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }
    });
    if (res.ok) {
      const rows = await res.json();
      if (rows && rows.length > 0 && rows[0].value !== null) {
        localStorage.setItem(key, JSON.stringify(rows[0].value));
        return rows[0].value;
      }
    }
  } catch (e) {}
  try {
    const local = localStorage.getItem(key);
    if (local) return JSON.parse(local);
  } catch (e) {}
  return fallback;
}

async function cloudSave(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  try {
    await fetch(`${SB_URL}/rest/v1/widgets_kv`, {
      method: 'POST',
      headers: {
        apikey: SB_KEY,
        Authorization: `Bearer ${SB_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
      },
      body: JSON.stringify({ key, value })
    });
  } catch (e) {}
}
