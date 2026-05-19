import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { campaignAPI } from '../services/api';
import Alert from '../components/Alert';
import { FiShare2, FiHeart } from 'react-icons/fi';

const CampaignDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [donationAmount, setDonationAmount] = useState('');
  const [donationMessage, setDonationMessage] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donating, setDonating] = useState(false);
  const [commenting, setCommenting] = useState(false);

  const currentAmount = Number(campaign?.current_amount || 0);
  const goalAmount = Number(campaign?.goal_amount || 0);

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const fetchCampaign = async () => {
    try {
      setLoading(true);
      const response = await campaignAPI.getById(id);
      setCampaign(response.data);
    } catch (err) {
      setError('Failed to load campaign');
    } finally {
      setLoading(false);
    }
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setDonating(true);
    try {
      await campaignAPI.donate(id, {
        amount: parseFloat(donationAmount),
        message: donationMessage,
        is_anonymous: isAnonymous,
      });
      setDonationAmount('');
      setDonationMessage('');
      fetchCampaign(); // Refresh campaign data
      setError(null);
    } catch (err) {
      setError('Failed to process donation');
    } finally {
      setDonating(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setCommenting(true);
    try {
      await campaignAPI.comment(id, { content: commentText });
      setCommentText('');
      fetchCampaign(); // Refresh campaign data
    } catch (err) {
      setError('Failed to post comment');
    } finally {
      setCommenting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading campaign...</p>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Campaign not found</p>
      </div>
    );
  }

  const daysLeft = campaign.end_date
    ? Math.ceil((new Date(campaign.end_date) - new Date()) / (1000 * 60 * 60 * 24))
    : 'N/A';

  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Campaign Details */}
          <div className="lg:col-span-2">
            {campaign.image_url && (
              <img
                src={campaign.image_url}
                alt={campaign.title}
                className="w-full h-96 object-cover rounded-lg mb-6"
              />
            )}

            <h1 className="text-4xl font-bold mb-4 text-gray-800">{campaign.title}</h1>

            <div className="flex items-center gap-4 mb-6 text-gray-600">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                {campaign.category}
              </span>
              <span className="text-sm">By {campaign.creator.username}</span>
            </div>

            <p className="text-gray-700 mb-6 text-lg leading-relaxed">{campaign.description}</p>

            {/* Donations Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Donations</h2>
              {campaign.donations.length === 0 ? (
                <p className="text-gray-600">No donations yet. Be the first!</p>
              ) : (
                <div className="space-y-4">
                  {campaign.donations.map(donation => (
                    <div key={donation.id} className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800">
                            {donation.is_anonymous ? 'Anonymous' : donation.donor.username}
                          </p>
                          <p className="text-accent-400 font-bold">${donation.amount}</p>
                        </div>
                        <p className="text-sm text-gray-500">
                          {new Date(donation.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      {donation.message && (
                        <p className="text-gray-600 mt-2 italic">{donation.message}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Comments Section */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Comments</h2>
              <form onSubmit={handleComment} className="mb-6">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Share your thoughts..."
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                  rows="3"
                  required
                />
                <button
                  type="submit"
                  disabled={!user || commenting}
                  className="mt-2 px-6 py-2 btn-accent text-white rounded-lg disabled:opacity-60 transition transform hover:-translate-y-0.5"
                >
                  {commenting ? 'Posting...' : 'Post Comment'}
                </button>
              </form>

              {campaign.comments.length === 0 ? (
                <p className="text-gray-600">No comments yet</p>
              ) : (
                <div className="space-y-4">
                  {campaign.comments.map(comment => (
                    <div key={comment.id} className="bg-white p-4 rounded-lg border border-gray-200">
                      <p className="font-semibold text-gray-800">{comment.user.username}</p>
                      <p className="text-gray-600 mt-2">{comment.content}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {new Date(comment.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Donation Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Raised</span>
                  <span className="text-accent-400 font-bold">
                    ${currentAmount.toFixed(2)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-accent-400 h-3 rounded-full transition-all"
                    style={{
                      width: `${goalAmount > 0 ? Math.min((currentAmount / goalAmount) * 100, 100) : 0}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                  <span>of ${goalAmount.toFixed(2)}</span>
                  <span className="font-semibold">
                    {goalAmount > 0 ? ((currentAmount / goalAmount) * 100).toFixed(1) : '0.0'}%
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div>
                  <p className="text-gray-600 text-sm">Days Left</p>
                  <p className="text-2xl font-bold text-gray-800">{daysLeft}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Donors</p>
                  <p className="text-2xl font-bold text-gray-800">{campaign.donation_count}</p>
                </div>
              </div>

              {/* Donation Form */}
              {user ? (
                <form onSubmit={handleDonate} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Amount ($)</label>
                    <input
                      type="number"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      placeholder="0.00"
                      min="0.01"
                      step="0.01"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message (optional)</label>
                    <textarea
                      value={donationMessage}
                      onChange={(e) => setDonationMessage(e.target.value)}
                      placeholder="Add a message..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                      rows="3"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-700">Make donation anonymous</span>
                  </label>

                  <button
                    type="submit"
                    disabled={donating || !donationAmount}
                    className="w-full btn-accent disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                  >
                    <FiHeart /> {donating ? 'Processing...' : 'Donate Now'}
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="w-full btn-accent text-white font-bold py-3 px-4 rounded-lg transition transform hover:-translate-y-0.5"
                >
                  Sign in to Donate
                </button>
              )}

              <button className="w-full mt-4 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2">
                <FiShare2 /> Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetail;
