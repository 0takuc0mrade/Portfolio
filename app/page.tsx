'use client';

import { useState } from 'react';
import { QuestCard } from '@/components/quest-card';
import { SkillGrid } from '@/components/skill-grid';
import { TrophyCard } from '@/components/trophy-card';
import { GameHeader } from '@/components/game-header';
import { SideMenu } from '@/components/side-menu';
import { PlayerStats } from '@/components/player-stats';
import { GameFooter } from '@/components/game-footer';

type Section = 'stats' | 'quests' | 'inventory' | 'trophies';

interface Quest {
  id: string;
  title: string;
  type: string;
  description: string;
  status: 'in-progress' | 'completed' | 'available';
  link: string;
}

interface Skill {
  name: string;
  icon: string;
}

export default function Home() {
  const [currentSection, setCurrentSection] = useState<Section>('stats');

  const quests: Quest[] = [
    {
      id: 'shobu',
      title: 'SHOBU',
      type: 'Onchain Betting',
      description: 'An onchain betting platform for provable games on Starknet, integrated with Cartridge.',
      status: 'in-progress',
      link: 'https://github.com/0takuc0mrade/Shobu'
    },
    {
      id: 'dark-waters',
      title: 'DARK WATERS',
      type: 'Dojo Game',
      description: 'A provable PvP battle game on Starknet built with the Dojo engine. Real-time multiplayer mechanics.',
      status: 'completed',
      link: 'https://github.com/0takuc0mrade/Dark-Waters'
    },
    {
      id: 'talos',
      title: 'TALOS',
      type: 'Agent Infrastructure',
      description: 'An all-in-one Agent-to-Agent (A2A) infrastructure protocol leveraging ERC-8004 for verifiable AI identity.',
      status: 'in-progress',
      link: 'https://github.com/0takuc0mrade/Talos'
    },
    {
      id: 'swiftrail',
      title: 'SWIFTRAIL',
      type: 'Checkout Stack',
      description: 'A gasless USDC checkout stack for Arbitrum Sepolia.',
      status: 'completed',
      link: 'https://github.com/0takuc0mrade/Swiftrail'
    },
    {
      id: 'konnect',
      title: 'KONNECT',
      type: 'Solana Marketplace',
      description: 'A campus marketplace app built on Solana with SolanaPay integration. I developed the smart contracts for this platform.',
      status: 'completed',
      link: 'https://github.com/0takuc0mrade/Konnect'
    },
    {
      id: 'school-survivor',
      title: 'SCHOOL SURVIVOR',
      type: 'Onchain Game',
      description: 'An onchain map exploration game featuring interactive NPCs and a dynamic random event system.',
      status: 'in-progress',
      link: 'https://github.com/0takuc0mrade'
    }
  ];

  const skills: Skill[] = [
    { name: 'SOLIDITY', icon: '⚡' },
    { name: 'CAIRO', icon: '🔷' },
    { name: 'RUST', icon: '🦀' },
    { name: 'DOJO', icon: '🎮' },
    { name: 'FOUNDRY', icon: '🔨' },
    { name: 'WEB3.JS', icon: '⛓️' }
  ];

  return (
    <main className="min-h-screen bg-rpg-dark p-4 md:p-8">
      <GameHeader />

      {/* Main Container */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
        <SideMenu currentSection={currentSection} onSectionChange={setCurrentSection} />

        {/* Right Content Area */}
        <div className="md:col-span-3 space-y-4">
          {/* PLAYER STATS SECTION */}
          {currentSection === 'stats' && <PlayerStats />}

          {/* QUEST LOG SECTION */}
          {currentSection === 'quests' && (
            <div className="rpg-section">
              <div className="rpg-title">QUEST LOG - ACTIVE OBJECTIVES</div>

              {quests.map((quest) => (
                <QuestCard
                  key={quest.id}
                  title={quest.title}
                  type={quest.type}
                  description={quest.description}
                  status={quest.status}
                  link={quest.link}
                />
              ))}
            </div>
          )}

          {/* INVENTORY SECTION */}
          {currentSection === 'inventory' && (
            <div className="rpg-section">
              <div className="rpg-title">INVENTORY - SKILLS & TOOLS</div>

              <SkillGrid skills={skills} />

              <div className="border-t-4 border-rpg-border pt-4 space-y-3">
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 'bold', color: '#ffff00', marginBottom: '0.5rem' }}>
                    WEAPON PROFICIENCIES:
                  </div>
                  <div style={{ fontSize: '0.75rem', lineHeight: '1.3', color: '#d4d4d4' }}>
                    ⚡ Smart Contract Development (Solidity, Cairo)<br/>
                    🎮 Game Engine Mastery (Dojo, Game Dev)<br/>
                    🔨 Development Tools (Foundry, Hardhat)<br/>
                    ⛓️ Blockchain Integration (Web3.js, Ethers)
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.86rem', fontWeight: 'bold', color: '#ffff00', marginBottom: '0.5rem' }}>
                    GEAR QUALITY:
                  </div>
                  <div style={{ fontSize: '0.75rem', lineHeight: '1.3', color: '#d4d4d4' }}>
                    A powerful arsenal of tools and technologies. Each skill has been honed through countless challenges and deployments across the blockchain ecosystem.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TROPHIES SECTION */}
          {currentSection === 'trophies' && (
            <div className="rpg-section">
              <div className="rpg-title">ACHIEVEMENT LOG - TROPHIES & RECORDS</div>

              <TrophyCard
                icon="🏆"
                title="SOLANA STUDENTS AFRICA HACKATHON"
                rarity="legendary"
                details="FIRST PLACE VICTORY"
                description="Hackathon Champion - Developed and deployed an innovative blockchain solution that impressed judges and community. This victory marks a significant achievement in the Web3 development journey."
              />

              <TrophyCard
                icon="⭐"
                title="100+ SMART CONTRACTS DEPLOYED"
                rarity="epic"
                details="DEPLOYMENT MILESTONE"
                description="Successfully launched across multiple blockchain networks including Ethereum, Starknet, and more. Each contract battle-tested and verified on mainnet."
              />

              <TrophyCard
                icon="🎮"
                title="GAME JAM CHAMPION"
                rarity="rare"
                details="MULTIPLE TOURNAMENT VICTORIES"
                description="Competed in numerous Dojo game jam events and emerged victorious. Created engaging gameplay experiences with real-time mechanics and innovative designs."
              />
            </div>
          )}
        </div>
      </div>

      <GameFooter />
    </main>
  );
}
