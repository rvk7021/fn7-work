import React, { useState } from 'react';
import './EngagementStrategies.css';

const EngagementStrategies = ({ strategies, topic }) => {
  const [activeTab, setActiveTab] = useState('engage');

  const platformIcons = {
    'Reddit': '🔴',
    'X': '🐦',
    'Twitter': '🐦',
    'LinkedIn': '💼',
    'Facebook': '📘',
    'YouTube': '▶️'
  };

  const getPlatformIcon = (platform) => {
    return platformIcons[platform] || '🌐';
  };

  const handleEngage = (strategyId) => {
    console.log('Engaging with strategy:', strategyId);
    // TODO: Implement engagement logic
  };

  const totalPosts = strategies.reduce((sum, s) => sum + (s.post_count || 0), 0);

  return (
    <div className="engagement-strategies">
      <div className="strategies-header">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'engage' ? 'active' : ''}`}
            onClick={() => setActiveTab('engage')}
          >
            Engage
          </button>
          <button 
            className={`tab ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            Insights
          </button>
          <button 
            className={`tab ${activeTab === 'leads' ? 'active' : ''}`}
            onClick={() => setActiveTab('leads')}
          >
            Leads
          </button>
        </div>
      </div>

      <div className="strategies-content">
        <h1 className="strategies-title">Engagement Strategies</h1>
        {strategies.length > 0 ? (
          <>
            <p className="strategies-subtitle">
              Scout has identified {strategies.length} comment strategies across {totalPosts} posts.
            </p>
            <div className="strategies-grid">
              {strategies.map((strategy, index) => (
                <div key={strategy.id || index} className="strategy-card">
                  <div className="strategy-posts">
                    <span className="post-count">{strategy.post_count || 0} Posts</span>
                    <span className="post-platforms">
                      across {strategy.platforms?.join(', ') || 'multiple platforms'}
                    </span>
                    <div className="platform-icons">
                      {strategy.platforms?.map((platform, idx) => (
                        <span key={idx} className="platform-icon" title={platform}>
                          {getPlatformIcon(platform)}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="strategy-description">
                    <h3 className="strategy-title">{strategy.strategy || strategy.buyer_segment}</h3>
                    <p className="strategy-opportunity">
                      <strong>Opportunity:</strong> {strategy.opportunity}
                    </p>
                    <p className="strategy-traffic">
                      <strong>Organic Traffic:</strong> {strategy.expected_clicks || 9} clicks per comment expected as {strategy.traffic_reason || 'buyers research thoroughly before making purchase decisions'}
                    </p>
                  </div>

                  <button 
                    className="engage-button"
                    onClick={() => handleEngage(strategy.id || index)}
                  >
                    Engage now
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p>No engagement strategies found yet. Start a conversation to discover buyer conversations!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EngagementStrategies;

