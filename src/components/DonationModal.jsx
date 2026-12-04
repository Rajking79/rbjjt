import React, { useState } from 'react';
import { X, Copy, Check, Heart, Building, Download, ExternalLink, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TRUST_INFO } from '../data/trustData';
import logoHD from '../assets/rbjjt-logo-hd.jpg';
import { verifyTransactionNumber } from '../utils/transactionVerifier';

export function DonationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [copiedField, setCopiedField] = useState(null);
  const [amount, setAmount] = useState('1100');
  const [donorName, setDonorName] = useState('');
  const [txnNumber, setTxnNumber] = useState('');
  const [verifiedTxn, setVerifiedTxn] = useState(null);
  const [receiptError, setReceiptError] = useState('');
  const [cause, setCause] = useState('शिक्षा एवं बाल सहायता (Education)');
  const [receiptReady, setReceiptReady] = useState(false);

  const amounts = ['251', '501', '1100', '2100', '5100', '11000'];

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const upiLink = `upi://pay?pa=${TRUST_INFO.bankDetails.upiId}&pn=${encodeURIComponent(TRUST_INFO.bankDetails.accountHolder)}&am=${amount}&cu=INR&tn=${encodeURIComponent(cause)}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiLink)}&color=5C3A21&bgcolor=FFFFFF`;

  const handleCreateReceipt = (e) => {
    e.preventDefault();
    setReceiptError('');

    if (!donorName.trim()) {
      setReceiptError('कृपया दानदाता का पूरा नाम भरें।');
      return;
    }

    const verification = verifyTransactionNumber(txnNumber);
    if (!verification.valid) {
      setReceiptError(verification.error);
      setVerifiedTxn(null);
      return;
    }

    setVerifiedTxn(verification);
    setReceiptReady(true);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch(err) {}
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Heart size={22} fill="var(--color-primary)" color="var(--color-primary)" />
            <h3 className="modal-title">सहयोग एवं दान (Donate Online)</h3>
          </div>
          <button onClick={onClose} className="modal-close-btn" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Quick Bank Summary */}
          <div style={{
            background: 'var(--color-bg)',
            border: '1.5px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>खाता धारक:</span>
              <strong style={{ color: 'var(--color-primary)', fontSize: '0.92rem' }}>
                {TRUST_INFO.bankDetails.accountHolder}
              </strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>खाता संख्या (A/C):</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <strong style={{ fontFamily: 'monospace', fontSize: '1.1rem', color: 'var(--color-primary)' }}>
                  {TRUST_INFO.bankDetails.accountNumber}
                </strong>
                <button 
                  onClick={() => copyToClipboard(TRUST_INFO.bankDetails.accountNumber, 'acc')}
                  className="copy-btn"
                >
                  {copiedField === 'acc' ? <Check size={12} color="#059669" /> : <Copy size={12} />}
                  <span>{copiedField === 'acc' ? "कॉपी" : "कॉपी"}</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>IFSC कोड:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <strong style={{ fontFamily: 'monospace', fontSize: '1rem' }}>
                  {TRUST_INFO.bankDetails.ifsc}
                </strong>
                <button 
                  onClick={() => copyToClipboard(TRUST_INFO.bankDetails.ifsc, 'ifsc')}
                  className="copy-btn"
                >
                  {copiedField === 'ifsc' ? <Check size={12} color="#059669" /> : <Copy size={12} />}
                  <span>{copiedField === 'ifsc' ? "कॉपी" : "कॉपी"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Amount Selector */}
          <label className="form-label" style={{ marginBottom: '0.4rem', display: 'block' }}>
            सहयोग राशि चुनें (Amount):
          </label>
          <div className="amount-chips-grid" style={{ marginBottom: '1.25rem' }}>
            {amounts.map((amt) => (
              <button
                key={amt}
                type="button"
                className={`amount-chip ${amount === amt ? 'active' : ''}`}
                onClick={() => setAmount(amt)}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          {/* QR Code Frame */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'var(--color-primary-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            border: '1.5px dashed var(--color-gold)',
            marginBottom: '1.5rem'
          }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-gold-dark)', marginBottom: '0.5rem' }}>
              UPI QR SCAN (₹{amount})
            </span>
            <div style={{ background: '#FFF', padding: '0.6rem', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-sm)' }}>
              <img src={qrUrl} alt="Donation QR Code" style={{ width: '160px', height: '160px', display: 'block' }} />
            </div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.6rem' }}>
              GPay, PhonePe, Paytm, BHIM द्वारा स्कैन करें
            </span>
          </div>

          {/* Donor Receipt Generator (Transaction Number Required & Verified) */}
          {receiptReady && verifiedTxn ? (
            <div style={{
              background: '#FFF',
              border: '1.5px solid #2E7D5B',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              color: '#241A15',
              boxShadow: 'var(--shadow-md)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E5E7EB', paddingBottom: '0.55rem', marginBottom: '0.65rem', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img src={logoHD} alt="RBJJT Logo" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--color-gold)' }} />
                  <div>
                    <strong style={{ color: 'var(--color-primary)', fontSize: '0.92rem', display: 'block' }}>राष्ट्रीय बौद्ध जन जागरण ट्रस्ट</strong>
                    <span style={{ fontSize: '0.74rem', color: '#6B5E52', fontWeight: 700 }}>{TRUST_INFO.regNo} • डिजिटल दान रसीद</span>
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>{new Date().toLocaleDateString('hi-IN')}</span>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#EDF7F2', color: '#2E7D5B', padding: '3px 8px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                <CheckCircle2 size={14} />
                <span>ट्रांजेक्शन सत्यापित ({verifiedTxn.methodLabel})</span>
              </div>
              <p style={{ fontSize: '0.88rem', margin: '0.25rem 0' }}><strong>दानदाता:</strong> {donorName}</p>
              <p style={{ fontSize: '0.88rem', margin: '0.25rem 0' }}><strong>खाता धारक:</strong> {TRUST_INFO.bankDetails.accountHolder}</p>
              <p style={{ fontSize: '0.88rem', margin: '0.25rem 0' }}><strong>ट्रांजेक्शन / UTR नं.:</strong> <code style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{verifiedTxn.normalized}</code></p>
              <p style={{ fontSize: '0.88rem', margin: '0.25rem 0' }}><strong>राशि:</strong> ₹{amount}</p>
              <p style={{ fontSize: '0.88rem', margin: '0.25rem 0' }}><strong>प्रकल्प:</strong> {cause}</p>
              <p style={{ fontSize: '0.82rem', color: '#2E7D5B', fontWeight: 700, marginTop: '0.45rem' }}>
                ✓ साधुवाद! आपका योगदान समाज कल्याण में उपयोग होगा।
              </p>
              <button 
                type="button"
                onClick={() => window.print()}
                className="btn btn-primary btn-sm"
                style={{ width: '100%', marginTop: '0.65rem' }}
              >
                <Download size={14} />
                <span>रसीद प्रिंट करें</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleCreateReceipt} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input 
                type="text" 
                placeholder="दानदाता का पूरा नाम (रसीद हेतु) *"
                className="form-input"
                value={donorName}
                onChange={(e) => { setDonorName(e.target.value); setReceiptError(''); }}
              />
              <input 
                type="text" 
                placeholder="ट्रांजेक्शन / UTR नंबर (12 अंकों का Ref No.) *"
                className="form-input"
                style={{ fontFamily: 'monospace' }}
                value={txnNumber}
                onChange={(e) => { setTxnNumber(e.target.value); setReceiptError(''); }}
              />
              {receiptError && (
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.45rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '6px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  lineHeight: 1.45
                }}>
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{receiptError}</span>
                </div>
              )}
              <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                <ShieldCheck size={16} />
                <span>ट्रांजेक्शन वेरीफाई कर रसीद प्राप्त करें</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
