interface TrophyCardProps {
  icon: string;
  title: string;
  rarity: 'legendary' | 'epic' | 'rare';
  description: string;
  details?: string;
}

export function TrophyCard({ icon, title, rarity, description, details }: TrophyCardProps) {
  const rarityConfig = {
    legendary: { text: '★ LEGENDARY', color: '#ffff00' },
    epic: { text: '★ EPIC', color: '#ffa500' },
    rare: { text: '★ RARE', color: '#ff6b35' }
  };

  const config = rarityConfig[rarity];

  return (
    <div className="rpg-trophy">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div style={{ fontSize: '1.458rem', fontWeight: 'bold', color: '#ffff00', marginBottom: '0.25rem' }}>
            {icon} {title}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#ffa500' }}>
            {details || 'Achievement Unlocked'}
          </div>
        </div>
        <div className="rpg-quest-status" style={{ background: '#2d5a3d', borderColor: '#ff6b35' }}>
          {config.text}
        </div>
      </div>
      <div style={{ fontSize: '0.75rem', lineHeight: '1.3', color: '#d4d4d4' }}>
        {description}
      </div>
    </div>
  );
}
