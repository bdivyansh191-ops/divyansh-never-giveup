import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { toInternationalMorse, getBrandMonogram } from '../morse';

describe('Morse code & brand monogram utilities', () => {
  it('converts standard letters and preserves word spaces', () => {
    assert.equal(toInternationalMorse('SOS'), '... --- ...');
    assert.equal(toInternationalMorse('STUDIO ONE'), '... - ..- -.. .. --- / --- -. .');
  });

  it('gracefully skips unsupported characters without breaking', () => {
    assert.equal(toInternationalMorse('DIVYANSH! ★'), '-.. .. ...- -.-- .- -. ... ....');
    assert.equal(toInternationalMorse(''), '');
  });

  it('extracts uppercase monogram from website name', () => {
    assert.equal(getBrandMonogram('DIVYANSH.'), 'D');
    assert.equal(getBrandMonogram('  akshat studio '), 'A');
    assert.equal(getBrandMonogram(''), 'D');
  });
});
