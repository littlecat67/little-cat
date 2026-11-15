interface Widget {
  name: string | null;
  count: number;
}

async function fetchWidget(guildId: string): Promise<Widget> {
  const response = await fetch(`https://discord.com/api/guilds/${encodeURIComponent(guildId)}/widget.json`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Discord HTTP ${response.status}`);
  const data: { name?: unknown; presence_count?: unknown } = await response.json();
  if (typeof data.presence_count !== 'number' || !Number.isFinite(data.presence_count)) {
    throw new Error('Discord did not return an online count');
  }
  return { name: typeof data.name === 'string' ? data.name : null, count: data.presence_count };
}

for (const status of document.querySelectorAll<HTMLElement>('[data-guild-id]')) {
  const id = status.dataset.guildId;
  if (!id) continue;
  const widget = status.closest('.discord-widget');
  void fetchWidget(id).then(({ name, count }) => {
    status.textContent = `${count.toLocaleString('zh-TW')} 位上線`;
    const label = widget?.querySelector('[data-widget-name]');
    if (label && name) label.textContent = name;
  }).catch(() => {
    status.textContent = '無法取得人數';
    widget?.querySelector('[data-widget-dot]')?.classList.add('widget-dot-error');
  });
}