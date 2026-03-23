interface SkillGridProps {
  skills: Array<{
    name: string;
    icon: string;
  }>;
}

export function SkillGrid({ skills }: SkillGridProps) {
  return (
    <div className="rpg-grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
      {skills.map((skill) => (
        <div key={skill.name} className="rpg-skill-item">
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{skill.icon}</div>
          <div style={{ fontSize: '0.86rem', fontWeight: 'bold' }}>{skill.name}</div>
        </div>
      ))}
    </div>
  );
}
