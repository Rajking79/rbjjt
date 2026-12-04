/**
 * Client-side Transaction / UTR Reference Number verification helper
 * Validates Indian UPI Ref No. (12 digits) & Bank NEFT/IMPS/RTGS UTR formats (12-22 alphanumeric),
 * and rejects dummy, repeated, sequential, or malformed entries.
 */

const BLOCKED_KEYWORDS = [
  'TEST',
  'DEMO',
  'FAKE',
  'DUMMY',
  'SAMPLE',
  'XXXX',
  'ABCD',
  'NULL',
  'NONE',
  'INVALID',
  'ADMIN'
];

const SEQUENTIAL_PATTERNS = [
  '01234567',
  '12345678',
  '23456789',
  '98765432',
  '87654321',
  '09876543'
];

export function verifyTransactionNumber(rawInput) {
  const normalized = (rawInput || '').trim().toUpperCase();

  if (!normalized) {
    return {
      valid: false,
      normalized: '',
      error: 'कृपया भुगतान का ट्रांजेक्शन / UTR नंबर दर्ज करें।'
    };
  }

  if (/\s/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'ट्रांजेक्शन / UTR नंबर में खाली स्थान (Space) नहीं होना चाहिए।'
    };
  }

  if (!/^[A-Z0-9]+$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'ट्रांजेक्शन / UTR नंबर में केवल अक्षर (A-Z) और अंक (0-9) ही मान्य हैं।'
    };
  }

  if (normalized.length < 12 || normalized.length > 22) {
    return {
      valid: false,
      normalized,
      error: 'अमान्य ट्रांजेक्शन / UTR नंबर! सही UPI Ref No. (12 अंक) या बैंक UTR (12–22 अक्षर/अंक) दर्ज करें।'
    };
  }

  // Reject all identical characters like 000000000000 or 111111111111
  if (/^([A-Z0-9])\1+$/.test(normalized)) {
    return {
      valid: false,
      normalized,
      error: 'यह ट्रांजेक्शन नंबर अमान्य प्रतीत होता है (समान अंक दोहराए गए हैं)। कृपया वास्तविक UTR नंबर दर्ज करें।'
    };
  }

  // Reject obvious dummy keywords or sequential digits
  if (
    BLOCKED_KEYWORDS.some((kw) => normalized.includes(kw)) ||
    SEQUENTIAL_PATTERNS.some((seq) => normalized.includes(seq))
  ) {
    return {
      valid: false,
      normalized,
      error: 'गलत या अमान्य ट्रांजेक्शन नंबर! कृपया बैंक/UPI ऐप की रसीद से सही 12-अंकीय Ref/UTR नंबर दर्ज करें।'
    };
  }

  const digitCount = (normalized.match(/\d/g) || []).length;
  if (digitCount < 6) {
    return {
      valid: false,
      normalized,
      error: 'अमान्य UTR प्रारूप! कृपया कम से कम 6 अंकों वाला वास्तविक UPI/बैंक ट्रांजेक्शन नंबर दर्ज करें।'
    };
  }

  // Pure 12-digit UPI Ref vs Alphanumeric Bank NEFT/IMPS/RTGS UTR
  const isPureUpi = /^\d{12}$/.test(normalized);
  if (/^\d+$/.test(normalized) && normalized.length !== 12 && normalized.length !== 16) {
    return {
      valid: false,
      normalized,
      error: 'UPI ट्रांजेक्शन / UTR नंबर सामान्यतः 12 अंकों का होता है (जैसे: 418529637412)। कृपया पुनः जाँचें।'
    };
  }

  return {
    valid: true,
    normalized,
    methodLabel: isPureUpi ? 'UPI Ref No. (12-Digit)' : 'Bank UTR / IMPS / NEFT'
  };
}
