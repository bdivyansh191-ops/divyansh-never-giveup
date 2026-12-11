import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateUploadFile,
  acceptInviteSchema,
  isMobileUserAgent,
} from '../validation';

describe('validateUploadFile', () => {
  it('accepts valid image within limit', () => {
    const res = validateUploadFile({ type: 'image/jpeg', size: 1024 * 1024, name: 'photo.jpg' });
    assert.equal(res.ok, true);
    if (res.ok) assert.equal(res.bucket, 'portfolio-images');
  });

  it('accepts valid PDF within limit', () => {
    const res = validateUploadFile({ type: 'application/pdf', size: 2 * 1024 * 1024, name: 'cert.pdf' });
    assert.equal(res.ok, true);
    if (res.ok) assert.equal(res.bucket, 'portfolio-documents');
  });

  it('rejects oversized image', () => {
    const res = validateUploadFile({ type: 'image/png', size: 15 * 1024 * 1024, name: 'huge.png' });
    assert.equal(res.ok, false);
  });

  it('rejects unsupported executable file', () => {
    const res = validateUploadFile({ type: 'application/x-msdownload', size: 1024, name: 'bad.exe' });
    assert.equal(res.ok, false);
  });
});

describe('acceptInviteSchema', () => {
  it('requires strong 12+ char password', () => {
    const weak = acceptInviteSchema.safeParse({ token: 'a'.repeat(32), password: 'short' });
    assert.equal(weak.success, false);

    const strong = acceptInviteSchema.safeParse({ token: 'a'.repeat(32), password: 'StrongPassword123' });
    assert.equal(strong.success, true);
  });
});

describe('isMobileUserAgent', () => {
  it('detects mobile user agents and allows desktop', () => {
    assert.equal(isMobileUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'), true);
    assert.equal(isMobileUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0.0.0'), false);
  });
});
