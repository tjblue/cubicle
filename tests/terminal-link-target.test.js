import test from 'node:test';
import assert from 'node:assert/strict';
import { terminalLinkPosition } from '../src/terminal-link-target.js';

function panel(id, left, top, width = 100, height = 100) {
  return { id, group: { element: { getBoundingClientRect: () => ({ left, right: left + width, top, width, height }) } } };
}
test('opens in the topmost pane to the right or splits the source', () => {
  const source = panel('source', 0, 100), top = panel('top', 100, 0), bottom = panel('bottom', 100, 100), left = panel('left', 0, 0);
  assert.deepEqual(terminalLinkPosition('source', [source, bottom, left, top]), { referencePanel: 'top', direction: 'within' });
  const farRight = panel('far-right', 200, 0);
  assert.deepEqual(terminalLinkPosition('source', [source, top, farRight]), { referencePanel: 'far-right', direction: 'within' });
  assert.deepEqual(terminalLinkPosition('source', [source, left]), { referencePanel: 'source', direction: 'right' });
});
