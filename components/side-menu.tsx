type Section = 'stats' | 'quests' | 'inventory' | 'trophies';

interface SideMenuProps {
  currentSection: Section;
  onSectionChange: (section: Section) => void;
}

const menuItems: Array<{ id: Section; label: string }> = [
  { id: 'stats', label: 'STATS' },
  { id: 'quests', label: 'QUESTS' },
  { id: 'inventory', label: 'INVENTORY' },
  { id: 'trophies', label: 'TROPHIES' }
];

export function SideMenu({ currentSection, onSectionChange }: SideMenuProps) {
  return (
    <div className="rpg-section md:col-span-1 h-fit">
      <div className="rpg-title">MENU</div>
      <div className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`rpg-button w-full text-left px-2 ${currentSection === item.id ? 'bg-rpg-accent text-rpg-dark' : ''}`}
            style={{ fontSize: '0.45rem' }}
          >
            ▶ {item.label}
          </button>
        ))}
        <a
          href="https://github.com/0takuc0mrade"
          target="_blank"
          rel="noopener noreferrer"
          className="rpg-button w-full text-left block px-2"
          style={{ fontSize: '0.45rem' }}
        >
          ▶ GITHUB
        </a>
      </div>
    </div>
  );
}
