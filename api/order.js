export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');

  const d = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  const cut = (v, n = 1000) => String(v || '—').slice(0, n);

  const embed = {
    title: '🛒 Nouvelle commande Orion',
    color: 0x35e0d0,
    fields: [
      { name: 'Prénom', value: cut(d.firstName), inline: true },
      { name: 'Nom', value: cut(d.lastName), inline: true },
      { name: 'E-mail', value: cut(d.email) },
      { name: 'Discord', value: cut(d.discord), inline: true },
      { name: 'Téléphone', value: cut(d.phone), inline: true },
      { name: 'Pays', value: cut(d.country), inline: true },
      { name: 'Projet', value: cut(d.projectName) + ' (' + cut(d.projectType) + ')' },
      { name: 'Description', value: cut(d.projectDescription) },
      { name: 'Objectif / Public', value: cut(d.mainGoal) + ' / ' + cut(d.targetAudience) },
      { name: 'Style / Couleurs', value: cut(d.style) + ' / ' + cut(d.brandColors) },
      { name: 'Budget / Date', value: cut(d.budget) + ' / ' + cut(d.deadline) },
      { name: 'Options', value: cut(d.options) },
      { name: 'Total', value: cut(d.total) }
    ],
    timestamp: new Date().toISOString()
  };

  const r = await fetch(process.env.DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ embeds: [embed] })
  });

  return res.status(r.ok ? 200 : 502).send(r.ok ? 'ok' : 'error');
}
