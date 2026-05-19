import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, donationAPI } from '../services/api';
import Alert from '../components/Alert';

const ProfilePage = () => {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchDonations();
    }
  }, [user]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const response = await donationAPI.myDonations();
      setDonations(response.data);
    } catch (err) {
      setError('Failed to load donations');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Alert type="error" message="You must be logged in to view your profile" />
      </div>
    );
  }

  const totalDonations = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);

  return (
    <div className="min-h-screen bg-transparent py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-4xl font-bold text-white">
                {user.username[0].toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {user.first_name} {user.last_name}
              </h1>
              <p className="text-gray-600">@{user.username}</p>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>

          {user.profile && (
            <div className="space-y-3 text-gray-700">
              {user.profile.bio && (
                <p><strong>Bio:</strong> {user.profile.bio}</p>
              )}
              {user.profile.city && (
                <p><strong>City:</strong> {user.profile.city}</p>
              )}
              {user.profile.country && (
                <p><strong>Country:</strong> {user.profile.country}</p>
              )}
              {user.profile.phone_number && (
                <p><strong>Phone:</strong> {user.profile.phone_number}</p>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Total Donations</h3>
            <p className="text-3xl font-bold text-primary-500">${totalDonations.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Campaigns Supported</h3>
            <p className="text-3xl font-bold text-primary-500">{donations.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-600 font-semibold mb-2">Average Donation</h3>
            <p className="text-3xl font-bold text-highlight-500">
              ${donations.length > 0 ? (totalDonations / donations.length).toFixed(2) : 0}
            </p>
          </div>
        </div>

        {/* Donations History */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Donation History</h2>

          {loading ? (
            <p className="text-gray-600">Loading donations...</p>
          ) : donations.length === 0 ? (
            <p className="text-gray-600">You haven't made any donations yet</p>
          ) : (
            <div className="space-y-4">
              {donations.map(donation => (
                <div key={donation.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-800">{donation.campaign.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{donation.campaign.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-accent-400 font-bold text-lg">${donation.amount}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(donation.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {donation.message && (
                    <p className="text-gray-600 text-sm mt-2 italic">{donation.message}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
