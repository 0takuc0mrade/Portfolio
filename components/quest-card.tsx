interface QuestCardProps {
  title: string;
  type: string;
  description: string;
  status: 'in-progress' | 'completed' | 'available';
  link: string;
}

export function QuestCard({ title, type, description, status, link }: QuestCardProps) {
  const statusDisplay = {
    'in-progress': '⏳ ACTIVE',
    'completed': '✓ DONE',
    'available': '◈ READY'
  };

  const buttonText = status === 'completed' ? 'VIEW REPOSITORY' : 'START QUEST';

  return (
    <div className="rpg-quest-card">
      <div className="flex justify-between items-start mb-2 gap-2">
        <div>
          <div style={{ fontSize: '1.62rem', fontWeight: 'bold', color: '#ff6b35', marginBottom: '0.25rem' }}>
            ▶ {title}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#888888' }}>
            [{type}]
          </div>
        </div>
        <div className="rpg-quest-status">
          {statusDisplay[status]}
        </div>
      </div>
      <div style={{ fontSize: '0.75rem', lineHeight: '1.3', color: '#d4d4d4', marginBottom: '0.75rem', paddingBottom: '0.75rem', borderBottom: '2px solid #4a4a6a' }}>
        {description}
      </div>
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="rpg-button w-full text-center hover:bg-rpg-accent-light"
      >
        {buttonText}
      </a>
    </div>
  );
}
