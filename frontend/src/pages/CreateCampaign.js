import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCampaigns } from '../context/CampaignContext';
import { campaignAPI } from '../services/api';
import Alert from '../components/Alert';

const CreateCampaign = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addCampaign } = useCampaigns();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goal_amount: '',
    category: 'other',
    image_url: '',
    end_date: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Alert type="error" message="You must be logged in to create a campaign" />
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setImageFile(file || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let response;

      if (imageFile) {
        const fd = new FormData();
        fd.append('title', formData.title);
        fd.append('description', formData.description);
        fd.append('goal_amount', formData.goal_amount);
        fd.append('category', formData.category);
        fd.append('image', imageFile);
        if (formData.end_date) fd.append('end_date', new Date(formData.end_date).toISOString());
        // allow optional external URL too
        if (formData.image_url && formData.image_url.trim()) fd.append('image_url', formData.image_url.trim());

        response = await campaignAPI.create(fd);
      } else {
        const payload = {
          title: formData.title,
          description: formData.description,
          goal_amount: formData.goal_amount,
          category: formData.category,
        };

        if (formData.image_url && formData.image_url.trim()) {
          payload.image_url = formData.image_url.trim();
        }

        if (formData.end_date) {
          payload.end_date = new Date(formData.end_date).toISOString();
        }

        response = await campaignAPI.create(payload);
      }
      addCampaign(response.data);
      navigate(`/campaigns/${response.data.id}`);
    } catch (err) {
      console.error('Create campaign error:', err);
      const data = err.response?.data;
      let message = 'Failed to create campaign. Please check your input.';
      if (!err.response) {
        message = 'Cannot reach server. Make sure backend is running on http://localhost:8000 and refresh.';
      } else if (data) {
        if (data.detail) message = data.detail;
        else if (data.error) message = data.error;
        else if (typeof data === 'object') {
          const msgs = Object.values(data).flat();
          message = Array.isArray(msgs) ? msgs.join('; ') : String(msgs);
        } else message = String(data);
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Create New Campaign</h1>
          <p className="text-gray-600 mb-6">Start your fundraising campaign today</p>

          {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Campaign Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Help Build a School"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell your story..."
                rows="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Goal Amount ($)</label>
                <input
                  type="number"
                  name="goal_amount"
                  value={formData.goal_amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0.01"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
                >
                  <option value="education">Education</option>
                  <option value="health">Health</option>
                  <option value="emergency">Emergency</option>
                  <option value="community">Community</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Image URL (optional)</label>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Or Upload Image (optional)</label>
              <input
                type="file"
                accept="image/*"
                name="image"
                onChange={handleFileChange}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Campaign End Date (optional)</label>
              <input
                type="datetime-local"
                name="end_date"
                value={formData.end_date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-accent-400 focus:ring-0"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-accent disabled:opacity-60 text-white font-bold py-3 px-4 rounded-lg transition transform hover:-translate-y-0.5"
              >
                {loading ? 'Creating Campaign...' : 'Create Campaign'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 border border-gray-300 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
