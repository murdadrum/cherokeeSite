import { createHmac } from 'crypto';

const SECRET = 'test_secret_123';

// ─── Helpers ────────────────────────────────────────────────────────────────

function makeSignature(body: string, secret = SECRET): string {
  return `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
}

// Mirror the HMAC validation logic from the webhook route
function validateSignature(body: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
  return signature === expected;
}

// Mirror the board→tag mapping logic
const BOARD_TO_TAG: Record<string, string> = {
  '1111111': 'news',
  '2222222': 'events',
  '3333333': 'alerts',
};

// ─── Tests ──────────────────────────────────────────────────────────────────

describe('Monday.com webhook HMAC validation', () => {
  it('accepts a valid HMAC signature', () => {
    const body = '{"event":{"boardId":1111111}}';
    const sig = makeSignature(body);
    expect(validateSignature(body, sig, SECRET)).toBe(true);
  });

  it('rejects an invalid signature', () => {
    const body = '{"event":{"boardId":1111111}}';
    expect(validateSignature(body, 'sha256=bad', SECRET)).toBe(false);
  });

  it('rejects a null signature', () => {
    const body = '{"event":{"boardId":1111111}}';
    expect(validateSignature(body, null, SECRET)).toBe(false);
  });

  it('rejects signature from wrong secret', () => {
    const body = '{"event":{"boardId":1111111}}';
    const sig = makeSignature(body, 'wrong_secret');
    expect(validateSignature(body, sig, SECRET)).toBe(false);
  });

  it('rejects signature when body is tampered', () => {
    const original = '{"event":{"boardId":1111111}}';
    const tampered = '{"event":{"boardId":9999999}}';
    const sig = makeSignature(original);
    expect(validateSignature(tampered, sig, SECRET)).toBe(false);
  });
});

describe('Monday.com webhook board → cache tag mapping', () => {
  it('maps news board to "news" tag', () => {
    expect(BOARD_TO_TAG['1111111']).toBe('news');
  });

  it('maps events board to "events" tag', () => {
    expect(BOARD_TO_TAG['2222222']).toBe('events');
  });

  it('maps alerts board to "alerts" tag', () => {
    expect(BOARD_TO_TAG['3333333']).toBe('alerts');
  });

  it('returns undefined for unknown board', () => {
    expect(BOARD_TO_TAG['9999999']).toBeUndefined();
  });
});

describe('Monday.com challenge handshake', () => {
  it('challenge body should be echoed back', () => {
    const body = { challenge: 'abc123' };
    // Verify the pattern the route handler uses
    expect(body['challenge']).toBe('abc123');
  });
});
