import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCampaigns } from '../context/CampaignContext';
import { campaignAPI } from '../services/api';
import CampaignCard from '../components/CampaignCard';
import Alert from '../components/Alert';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { campaigns, setCampaigns, setCurrentCampaign } = useCampaigns();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ totalCampaigns: 0, totalFunded: 0, totalDonated: 0 });
  // Payment widget state
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [proofFile, setProofFile] = useState(null);
  const [paymentMessage, setPaymentMessage] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(null);
  // MetaMask crypto payment state
  const [cryptoAmount, setCryptoAmount] = useState('0.01');
  const [paying, setPaying] = useState(false);
  const [cryptoError, setCryptoError] = useState(null);
  const [cryptoSuccess, setCryptoSuccess] = useState(null);

  const normalizeWalletError = (err) => {
    const rawMessage = err?.data?.message || err?.reason || err?.message || (err && String(err)) || 'Payment failed';
    const message = String(rawMessage);

    if (err?.code === 4001 || /user rejected|rejected the request/i.test(message)) {
      return 'Wallet connection was cancelled.';
    }
    if (/failed to connect to metamask/i.test(message)) {
      return 'Unable to connect to MetaMask. Please unlock MetaMask and try again.';
    }
    if (/already processing eth_requestaccounts/i.test(message)) {
      return 'MetaMask is already processing a connection request. Open MetaMask to continue.';
    }
    if (/meta(mask)? not detected|no ethereum provider/i.test(message)) {
      return 'MetaMask is not installed or not available in this browser.';
    }

    return message;
  };

  const fetchCampaigns = useCallback(async () => {
    try {
      setLoading(true);
      const response = await campaignAPI.getAll({ page: 1 });
      const campaignsData = response.data.results || response.data;
      setCampaigns(campaignsData);
      
      // Calculate stats
      if (user) {
        const myCampaigns = campaignsData.filter(c => c.creator.id === user.id);
        setStats({
          totalCampaigns: myCampaigns.length,
          totalFunded: campaignsData.length,
          totalDonated: user.profile?.total_donated || 0,
        });
      }
    } catch (err) {
      setError('Failed to load campaigns');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [setCampaigns, user]);

  useEffect(() => {
    fetchCampaigns();
  }, [fetchCampaigns]);

  const handleCampaignClick = (campaign) => {
    setCurrentCampaign(campaign);
    navigate(`/campaigns/${campaign.id}`);
  };

  const handleProofFileChange = (e) => {
    setProofFile(e.target.files[0]);
  };

  const handleUploadProof = async (e) => {
    e.preventDefault();
    if (!user) {
      setUploadError('You must be logged in to upload payment proof');
      return;
    }
    if (!country) {
      setUploadError('Please select a country');
      return;
    }
    if (!proofFile) {
      setUploadError('Please choose an image file as proof');
      return;
    }

    setUploading(true);
    setUploadError(null);
    try {
      const fd = new FormData();
      fd.append('country', country);
      if (paymentMethod) fd.append('payment_method', paymentMethod);
      fd.append('proof_file', proofFile);
      if (paymentMessage) fd.append('message', paymentMessage);

      // lazy-load paymentAPI to avoid circular imports
      const { paymentAPI } = await import('../services/api');
      await paymentAPI.create(fd);
      setUploadSuccess('Payment proof uploaded — thank you!');
      setProofFile(null);
      setPaymentMethod('');
      setCountry('');
      setPaymentMessage('');
    } catch (err) {
      console.error(err);
      setUploadError('Failed to upload proof');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      {/* Hero Section */}
        <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto shell-panel px-6 md:px-12 py-12 text-center">
          <p className="section-kicker mb-4">Honorable Mention • Community Funding</p>
          <h1 className="section-title mb-6">Fundraise With Purpose</h1>
          <p className="text-base md:text-xl text-[#4b443d] max-w-3xl mx-auto mb-8 leading-relaxed">
            Support bold ideas and real people. We help campaigns look premium, build trust fast, and inspire more contributions.
          </p>
          {!user && (
            <div className="space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 rounded-lg font-bold btn-ghost hover:bg-white/80 transition text-[#121212]"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/register')}
                className="px-6 py-3 rounded-lg font-bold btn-accent text-white hover:opacity-95 transition transform hover:-translate-y-0.5"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      {user && (
        <section className="max-w-6xl mx-auto px-4 py-8">
          {/* Payment Widget */}
          <div className="card-glass rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold mb-3">Send a Payment (external)</h3>
            <div className="flex items-center gap-4 mb-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Country</label>
                <select value={country} onChange={(e) => setCountry(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="">Select country</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="USA">USA</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="ml-4">
                <p className="text-sm">Pay with cryptocurrency</p>
                <div className="mt-2 flex items-center gap-2">
                  <input type="text" value={cryptoAmount} onChange={(e) => setCryptoAmount(e.target.value)} className="px-3 py-2 border rounded w-28" />
                  <button disabled={paying} onClick={async () => {
                    setCryptoError(null);
                    setCryptoSuccess(null);
                    if (!user) {
                      setCryptoError('Please sign in to pay with MetaMask');
                      return;
                    }
                    // dynamic import ethers to avoid bundler errors if not installed
                    try {
                      if (!window.ethereum) throw new Error('MetaMask not detected');
                      setPaying(true);
                      const ethersModule = await import('ethers');
                      const ethers = ethersModule.ethers || ethersModule.default || ethersModule;

                      const receiver = process.env.REACT_APP_CRYPTO_RECEIVER || '0x0000000000000000000000000000000000000000';

                      // helper to convert decimal ether string to hex wei string
                      const toWeiHex = (amountStr) => {
                        const s = String(amountStr || '0').trim();
                        if (!s || isNaN(Number(s))) return '0x0';
                        // Prefer using ethers utilities when available
                        if (ethers && ethers.utils && ethers.utils.parseEther && ethers.utils.hexlify) {
                          try {
                            const parsed = ethers.utils.parseEther(s);
                            return ethers.utils.hexlify(parsed);
                          } catch (e) {
                            return '0x0';
                          }
                        }
                        // Fallback: attempt a safe string-based conversion without BigInt
                        try {
                          const [intPart, fracPart = ''] = s.split('.');
                          const fracPadded = (fracPart + '0'.repeat(18)).slice(0, 18);
                          const weiStr = (intPart || '0') + fracPadded; // decimal digits in wei
                          const digits = weiStr.replace(/^0+/, '') || '0';
                          const hexMap = '0123456789abcdef';
                          let decimal = digits;
                          let hex = '';

                          while (decimal !== '0') {
                            let remainder = 0;
                            let nextDecimal = '';

                            for (let i = 0; i < decimal.length; i += 1) {
                              const current = remainder * 10 + Number(decimal[i]);
                              const quotient = Math.floor(current / 16);
                              remainder = current % 16;
                              if (nextDecimal !== '' || quotient !== 0) {
                                nextDecimal += String(quotient);
                              }
                            }

                            hex = hexMap[remainder] + hex;
                            decimal = nextDecimal || '0';
                          }

                          return '0x' + (hex || '0');
                        } catch (e) {
                          // fall through
                        }
                        // Last resort: return zero
                        return '0x0';
                      };

                      // Preferred: use ethers provider when available
                      if (ethers && ethers.providers && ethers.providers.Web3Provider) {
                        const provider = new ethers.providers.Web3Provider(window.ethereum);
                        // request wallet connection
                        await window.ethereum.request({ method: 'eth_requestAccounts' });
                        const signer = provider.getSigner();
                        const value = ethers.utils.parseEther(String(cryptoAmount || '0'));
                        const tx = await signer.sendTransaction({ to: receiver, value });
                        // record tx in backend (best-effort)
                        const network = await provider.getNetwork();
                        const { cryptoAPI } = await import('../services/api');
                        await cryptoAPI.create({ tx_hash: tx.hash, to_address: receiver, amount_eth: String(cryptoAmount), chain_id: network.chainId });
                        setCryptoSuccess('Transaction submitted: ' + tx.hash);
                      } else {
                        // Fallback: use window.ethereum.request directly (no ethers)
                        await window.ethereum.request({ method: 'eth_requestAccounts' });
                        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                        const from = accounts && accounts[0];
                        if (!from) throw new Error('No account available in MetaMask');
                        const txParams = {
                          from,
                          to: receiver,
                          value: toWeiHex(cryptoAmount),
                        };
                        const txHash = await window.ethereum.request({ method: 'eth_sendTransaction', params: [txParams] });
                        const { cryptoAPI } = await import('../services/api');
                        // chain id unknown in this fallback; backend can accept null
                        await cryptoAPI.create({ tx_hash: txHash, to_address: receiver, amount_eth: String(cryptoAmount), chain_id: null });
                        setCryptoSuccess('Transaction submitted: ' + txHash);
                      }
                    } catch (err) {
                      console.error('MetaMask payment error', err);
                      setCryptoError(normalizeWalletError(err));
                    } finally {
                      setPaying(false);
                    }
                  }} className="mt-1 bg-yellow-500 text-white px-3 py-2 rounded disabled:opacity-60 disabled:cursor-not-allowed">{paying ? 'Processing...' : 'Pay with MetaMask'}</button>
                </div>
                {cryptoError && <p className="text-red-600 mt-2">{cryptoError}</p>}
                {cryptoSuccess && <p className="text-accent-400 mt-2 break-all">{cryptoSuccess}</p>}
              </div>
            </div>

            {country === 'Pakistan' && (
              <div className="mb-3">
                <label className="block text-sm text-gray-700 mb-1">Payment Method</label>
                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="px-3 py-2 border rounded">
                  <option value="">Select method</option>
                  <option value="easypaisa">EasyPaisa</option>
                  <option value="jazzcash">JazzCash</option>
                </select>

                {paymentMethod && (
                  <div className="mt-3 p-4 border rounded bg-gray-50">
                    <p className="text-sm">Send here:</p>
                    <p className="font-semibold text-lg">+92-300-0000000</p>
                    <p className="text-xs text-gray-500">Please send the amount to the number above and then upload the screenshot below as proof.</p>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleUploadProof} className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Upload screenshot or image of payment</label>
                <input type="file" accept="image/*" onChange={handleProofFileChange} className="" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Optional message</label>
                <input type="text" value={paymentMessage} onChange={(e) => setPaymentMessage(e.target.value)} className="w-full px-3 py-2 border rounded focus:border-accent-400 focus:ring-0" />
              </div>
              {uploadError && <p className="text-red-600">{uploadError}</p>}
              {uploadSuccess && <p className="text-accent-400">{uploadSuccess}</p>}
              <div className="flex gap-2">
                <button type="submit" disabled={uploading} className="btn-accent text-white px-4 py-2 rounded disabled:opacity-60">
                  {uploading ? 'Uploading...' : 'Upload Proof'}
                </button>
                <button type="button" onClick={() => { setCountry(''); setPaymentMethod(''); setProofFile(null); setPaymentMessage(''); setUploadError(null); setUploadSuccess(null); }} className="px-4 py-2 border rounded">Reset</button>
              </div>
            </form>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-glass rounded-lg p-6">
              <h3 className="text-[#69615a] font-semibold mb-2 tracking-wide">My Campaigns</h3>
              <p className="text-3xl font-bold text-[#2a221c]">{stats.totalCampaigns}</p>
            </div>
            <div className="card-glass rounded-lg p-6">
              <h3 className="text-[#69615a] font-semibold mb-2 tracking-wide">Campaigns Funded</h3>
              <p className="text-3xl font-bold text-[#2a221c]">{stats.totalFunded}</p>
            </div>
            <div className="card-glass rounded-lg p-6">
              <h3 className="text-[#69615a] font-semibold mb-2 tracking-wide">Total Donated</h3>
              <p className="text-3xl font-bold text-[#2a221c]">${stats.totalDonated}</p>
            </div>
          </div>
        </section>
      )}

      {/* Campaigns Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-display uppercase tracking-[0.12em] text-4xl md:text-5xl mb-8 text-[#121212]">Featured Campaigns</h2>

        {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading campaigns...</p>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No campaigns found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map(campaign => (
              <CampaignCard
                key={campaign.id}
                campaign={campaign}
                onClick={() => handleCampaignClick(campaign)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
