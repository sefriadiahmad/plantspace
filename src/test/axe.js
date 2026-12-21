import axe from 'axe-core'

// jsdom has no layout engine, so color-contrast cannot be evaluated there.
// ponytail: rules checked in real browsers during Task 11 QA.
const rules = {
  'color-contrast': { enabled: false },
}

// axe measures text with a canvas to detect icon ligatures; jsdom has no canvas.
// ponytail: stubbed metrics, real rendering checked in Task 11 browser QA.
if (typeof HTMLCanvasElement !== 'undefined' && !HTMLCanvasElement.prototype.__axeStubbed) {
  HTMLCanvasElement.prototype.getContext = function getContext() {
    return {
      canvas: this,
      font: '',
      textAlign: '',
      textBaseline: '',
      measureText: (text) => ({ width: text.length * 10 }),
      fillText() {},
      clearRect() {},
      getImageData: (x, y, width, height) => ({
        data: new Uint8ClampedArray(Math.max(width, 0) * Math.max(height, 0) * 4),
      }),
    }
  }
  HTMLCanvasElement.prototype.__axeStubbed = true
}

export async function getAxeViolations(container = document.body) {
  const results = await axe.run(container, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    rules,
  })

  return results.violations
}

export function formatViolations(violations) {
  return violations
    .map(
      (violation) =>
        `${violation.id} (${violation.impact}): ${violation.help}\n${violation.nodes
          .map((node) => `  - ${node.target.join(', ')}`)
          .join('\n')}`,
    )
    .join('\n\n')
}
