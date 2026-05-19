import React from 'react';

const CampaignCard = ({ campaign, onClick }) => {
  const progressPercentage = Number(campaign.progress_percentage || 0);
  const currentAmount = Number(campaign.current_amount || 0);
  const goalAmount = Number(campaign.goal_amount || 0);
  
  return (
    <div onClick={onClick} className="card-glass rounded-xl hover:shadow-2xl transition-transform transform hover:-translate-y-1 cursor-pointer overflow-hidden">
      {campaign.image_url && (
        <div className="card-image-overlay">
          <img src={campaign.image_url} alt={campaign.title} className="w-full h-48 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      )}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-3xl font-display text-[#1a1714] leading-tight flex-1">{campaign.title}</h3>
          <span className="text-[0.65rem] tracking-[0.18em] uppercase bg-black/5 text-[#5f5448] px-3 py-1 rounded-full font-semibold">{campaign.category}</span>
        </div>

        <p className="text-[#4f473f] text-sm mb-4 line-clamp-2">{campaign.description}</p>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="w-full bg-black/10 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-[#1d1814] to-[#b37a41] h-3 rounded-full transition-all"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-[#5f5448] mt-2">
            ${currentAmount.toFixed(2)} of ${goalAmount.toFixed(2)}
          </p>
        </div>

        <div className="flex justify-between items-center text-sm text-[#5f5448]">
          <span>{campaign.donation_count} donations</span>
          <span className="font-semibold text-[#1f1812]">{progressPercentage.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
