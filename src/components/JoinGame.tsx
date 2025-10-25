import { useEffect, useMemo, useState } from 'react';
import { Home, Users, Key } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export function JoinGame({ onClose }: Props) {
  const [pin, setPin] = useState('');
  const [joined, setJoined] = useState(false);

  // Fake contest data for context panel — this could be fetched from an API
  const contest = useMemo(() => ({
    name: 'Friday Fun Quiz',
    createdBy: 'Alex',
    participants: 8,
    // ends in 12 minutes from mount
    endsAt: Date.now() + 1000 * 60 * 12
  }), []);

  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeLeft = Math.max(0, Math.floor((contest.endsAt - now) / 1000));
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const canJoin = pin.trim().length >= 4 && !joined;

  const handleJoin = () => {
    if (!canJoin) return;
    // simulate join
    setJoined(true);
    setTimeout(() => {
      // success — close panel after brief confirmation
      onClose();
    }, 900);
  };

  return (
    <div className="join-panel frosted-panel p-6 rounded-2xl shadow-lg bg-gradient-to-br from-white/3 to-white/2 text-white">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold">Join a Game</h2>
          <p className="text-sm text-white/75 mt-1">Enter a game PIN to join your friend's contest.</p>
        </div>
        <button onClick={onClose} className="btn-soft px-3 py-2">Close</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm text-white/80 mb-2">Enter PIN</label>
          <div className="flex items-center space-x-3">
            <div className="pin-input flex items-center bg-white/6 rounded-lg p-2">
              <Key className="w-5 h-5 text-white/80 mr-2" />
              <input
                aria-label="Game PIN"
                className="bg-transparent outline-none text-lg tracking-widest placeholder:text-white/40"
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, '').slice(0,8))}
              />
            </div>

            <button onClick={handleJoin} disabled={!canJoin} className={`px-4 py-2 rounded-lg text-white font-semibold ${canJoin ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-white/6 opacity-60'}`}>
              {joined ? 'Joined' : 'Join'}
            </button>
          </div>

          <div className="mt-4 text-sm text-white/80">Tip: Ask your friend for the 4-6 digit PIN. PIN only contains numbers.</div>
        </div>

        <aside className="bg-white/6 frosted-panel rounded-xl p-4 text-white">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/30 flex items-center justify-center"><Home className="w-5 h-5" /></div>
              <div>
                <div className="text-sm text-white/80">Contest</div>
                <div className="font-semibold text-white">{contest.name}</div>
              </div>
            </div>
            <div className="text-sm text-white/80">{minutes}:{seconds.toString().padStart(2,'0')}</div>
          </div>

          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-white/80">Created by</div>
            <div className="font-semibold">{contest.createdBy}</div>
          </div>

          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2 text-sm text-white/80"><Users className="w-4 h-4" /><span>Participants</span></div>
            <div className="font-semibold">{contest.participants}</div>
          </div>

          <div className="mt-3 text-xs text-white/70">Make sure to join before the timer runs out. If the contest fills up, ask the host to create a new one.</div>
        </aside>
      </div>
    </div>
  );
}

export default JoinGame;
