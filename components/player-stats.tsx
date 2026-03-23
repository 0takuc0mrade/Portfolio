export function PlayerStats() {
  return (
    <div className="rpg-section">
      <div className="rpg-title">PLAYER 1 STATS</div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">NAME:</span>
        <span className="rpg-stat-value">PETER JUNE</span>
      </div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">CLASS:</span>
        <span className="rpg-stat-value">SMART CONTRACT DEV</span>
      </div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">LEVEL:</span>
        <span className="rpg-stat-value">99</span>
      </div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">EXP:</span>
        <span className="rpg-stat-value">9999/9999 MAX</span>
      </div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">GUILD:</span>
        <span className="rpg-stat-value">WEB3 ORDER</span>
      </div>

      <div className="rpg-stat">
        <span className="rpg-stat-label">STATUS:</span>
        <span className="rpg-stat-value text-rpg-accent">ACTIVE</span>
      </div>

      <div className="border-t-4 border-rpg-border mt-4 pt-4 space-y-3">
        <div>
          <div style={{ fontSize: '0.86rem', fontWeight: 'bold', color: '#ffff00', marginBottom: '0.5rem' }}>
            ABILITIES:
          </div>
          <div style={{ fontSize: '0.75rem', lineHeight: '1.4', color: '#d4d4d4' }}>
            ▪ CONTRACT MASTERY - Deploy and audit smart contracts<br/>
            ▪ BLOCKCHAIN NAVIGATION - Navigate multiple chains<br/>
            ▪ GAME ENGINE EXPERTISE - Build interactive experiences<br/>
            ▪ WEB3 PROTOCOL KNOWLEDGE - Deep understanding of protocols
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.86rem', fontWeight: 'bold', color: '#ffff00', marginBottom: '0.5rem' }}>
            BIOGRAPHY:
          </div>
          <div style={{ fontSize: '0.75rem', lineHeight: '1.4', color: '#d4d4d4' }}>
            A legendary developer who conquered the blockchain realms. Specializing in Starknet game development, smart contract security, and Web3 innovation. Has survived countless hackathons and emerged victorious.
          </div>
        </div>
      </div>
    </div>
  );
}
