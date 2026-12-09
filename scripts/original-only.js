'use strict'

// Decides whether a video skips the HLS pipeline and is served as the
// original MP4 only ("original-only"). Two independent reasons to skip:
//
//  1. Recommended videos: they are curated, lightweight demos. Converting
//     them to HLS multiplies their storage for no playback benefit.
//  2. Small originals: below ORIGINAL_ONLY_MAX_BYTES the MP4 loads fast
//     on its own, so the HLS variants only triple the stored bytes.
//
// 10 MB was chosen because the recommended originals are 0.3-0.8 MB and a
// 30 s, 6 MB video becomes ~23 MB of HLS derivatives. File size (not
// duration) drives the cost, so duration is intentionally not a criterion.

const ORIGINAL_ONLY_MAX_BYTES = 10 * 1024 * 1024

function shouldSkipHls({ isRecommended, originalBytes }) {
  if (isRecommended) return true
  if (typeof originalBytes === 'number' && Number.isFinite(originalBytes)) {
    return originalBytes < ORIGINAL_ONLY_MAX_BYTES
  }
  return false
}

module.exports = { ORIGINAL_ONLY_MAX_BYTES, shouldSkipHls }
