interface Props {
  badges?: string[];
}

export function Badges({ badges = [] }: Props) {
  if (badges.length === 0) return (
    <div className="bg-white/6 frosted-panel rounded-xl p-4 text-white text-sm">No badges yet — complete levels to earn achievements.</div>
  );

  return (
    <div className="bg-white/6 frosted-panel rounded-xl p-4 text-white">
      <h4 className="text-sm font-semibold mb-3">Achievements</h4>
      <div className="flex flex-wrap gap-2">
        {badges.map((b) => (
          <div key={b} className="badge-md" title={b}>
            <span className="badge-icon">{b.charAt(0).toUpperCase()}</span>
            <span className="ml-2 text-sm">{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Badges;
