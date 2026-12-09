'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const { ORIGINAL_ONLY_MAX_BYTES, shouldSkipHls } = require('./original-only')

test('skips recommended videos regardless of size', () => {
  assert.equal(shouldSkipHls({ isRecommended: true, originalBytes: 50 * 1024 * 1024 }), true)
  assert.equal(shouldSkipHls({ isRecommended: true, originalBytes: 0 }), true)
})

test('skips small personal videos under 10 MB', () => {
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: 6 * 1024 * 1024 }), true)
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: ORIGINAL_ONLY_MAX_BYTES - 1 }), true)
})

test('does not skip personal videos of 10 MB or more', () => {
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: ORIGINAL_ONLY_MAX_BYTES }), false)
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: 100 * 1024 * 1024 }), false)
})

test('does not skip when the size is unknown', () => {
  assert.equal(shouldSkipHls({ isRecommended: false }), false)
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: Number.NaN }), false)
  assert.equal(shouldSkipHls({ isRecommended: false, originalBytes: '6000000' }), false)
})

test('threshold is 10 MB', () => {
  assert.equal(ORIGINAL_ONLY_MAX_BYTES, 10 * 1024 * 1024)
})
