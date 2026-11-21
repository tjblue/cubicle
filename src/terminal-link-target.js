// Pick the uppermost pane whose left edge is to the right of the source pane.
export function terminalLinkPosition(sourceId, panels) {
  const source = panels.find(panel => panel.id === sourceId);
  if (!source) return undefined;
  const sourceRect = source.group.element.getBoundingClientRect();
  const groups = new Map();
  for (const panel of panels) {
    if (panel.group === source.group || groups.has(panel.group)) continue;
    const rect = panel.group.element.getBoundingClientRect();
    if (rect.left >= sourceRect.right - 1 && rect.width > 0 && rect.height > 0) groups.set(panel.group, { panel, rect });
  }
  const target = [...groups.values()].sort((a, b) => a.rect.top - b.rect.top || b.rect.left - a.rect.left)[0];
  return target ? { referencePanel: target.panel.id, direction: 'within' } : { referencePanel: sourceId, direction: 'right' };
}
