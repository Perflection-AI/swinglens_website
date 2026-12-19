import React, { useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Reveal } from './Reveal';
import { DownloadCTA } from './DownloadCTA';
import { useDarkPage } from './useDarkPage';

const celebLeaders = [
  { rank: 1, name: 'Sean Walsh', tag: 'pro/celeb', mbti: 'VOID', score: 93 },
  { rank: 2, name: 'Luke Kwon', tag: 'celeb', mbti: 'FLAIR', score: 92 },
  { rank: 2, name: 'Bryson DeChambeau', tag: 'pro', mbti: 'VOID', score: 92 },
  { rank: 4, name: 'Sam Burns', tag: 'pro', mbti: 'VOID', score: 90 },
  { rank: 4, name: 'Grant Horvat', tag: 'celeb', mbti: 'RIZZ', score: 90 },
  { rank: 6, name: 'Jennie K-pop', tag: 'celeb', mbti: 'VOID', score: 86 },
  { rank: 7, name: 'Micah Morris', tag: 'celeb', mbti: 'VOID', score: 86 },
  { rank: 8, name: 'Brad Dalke', tag: 'pro/celeb', mbti: 'COPE', score: 84 },
  { rank: 8, name: 'Garrett Clark', tag: 'celeb', mbti: 'VOID', score: 84 },
  { rank: 8, name: 'Roger Federer', tag: 'celeb', mbti: 'VOID', score: 84 },
  { rank: 8, name: 'David Raya', tag: 'celeb', mbti: 'BRUH', score: 84 },
  { rank: 11, name: 'Matt Scharff', tag: 'celeb', mbti: 'FERL', score: 82 },
  { rank: 12, name: 'Lebron James', tag: 'celeb', mbti: 'BRUH', score: 75 },
  { rank: 13, name: 'Phil Mickelson', tag: 'pro', mbti: 'FLAIR', score: 74 },
  { rank: 14, name: 'Tom Holland', tag: 'celeb', mbti: 'RIZZ', score: 74 },
  { rank: 15, name: 'Kevin Hart', tag: 'celeb', mbti: 'RIZZ', score: 68 },
  { rank: 16, name: 'Bubbie Golf', tag: 'celeb', mbti: 'BRUH', score: 68 },
  { rank: 17, name: 'Steve Castaneda', tag: 'celeb', mbti: 'BRUH', score: 68 },
  { rank: 18, name: 'Erling Haaland', tag: 'celeb', mbti: 'BOZO', score: 48 },
];

const goodGoodLeaders = [
  { rank: 1, name: 'Sean Walsh', tag: 'celeb', mbti: 'RIZZ', score: 93 },
  { rank: 2, name: 'Luke Kwon', tag: 'celeb', mbti: 'FLAIR', score: 92 },
  { rank: 3, name: 'Grant Horvat', tag: 'celeb', mbti: 'RIZZ', score: 90 },
  { rank: 4, name: 'Brad Dalke', tag: 'pro/celeb', mbti: 'COPE', score: 84 },
  { rank: 4, name: 'Garrett Clark', tag: 'celeb', mbti: 'VOID', score: 84 },
  { rank: 6, name: 'Bubbie Golf', mbti: 'BRUH', score: 68 },
  { rank: 6, name: 'Steve Castaneda', mbti: 'BRUH', score: 68 },
];

const soccerLeaderboard = [
  { rank: 1, name: 'David Raya', tag: 'celeb', mbti: 'BRUH', score: 84 },
  { rank: 2, name: 'Erling Haaland', tag: 'celeb', mbti: 'BOZO', score: 48 },
];

// Medal colors tuned for the dark theme: amber gold, cool silver, warm bronze.
const medalColor: Record<number, string> = {
  1: '#f6c744',
  2: '#c9d6d4',
  3: '#d99a5b',
};

interface Leader {
  rank: number;
  name: string;
  tag?: string;
  mbti: string;
  score: number;
}

const ArrowIcon: React.FC = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-center mb-5">
    <p className="sa-lbl sa-tag sa-tag--center">{children}</p>
  </div>
);

const LeaderRow: React.FC<{ leader: Leader; showMedals: boolean; showTag: boolean }> = ({ leader, showMedals, showTag }) => {
  const { rank, name, tag, mbti, score } = leader;
  const isMedal = showMedals && rank <= 3;
  return (
    <div className={`sa-row flex items-center gap-3 sm:gap-4 px-4 sm:px-7 py-4${isMedal ? ' sa-row--top' : ''}`}>
      <div className="w-8 flex-shrink-0 flex items-center justify-center">
        {isMedal ? (
          <Trophy
            className="w-5 h-5"
            style={{ color: medalColor[rank], filter: `drop-shadow(0 0 8px ${medalColor[rank]}66)` }}
            fill={medalColor[rank]}
          />
        ) : (
          <span className="sa-num sa-mute text-lg">{rank}</span>
        )}
      </div>

      <div className="sa-avatar">
        {name.split(' ').map((p) => p[0]).join('')}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="sa-ink font-bold text-[15px] leading-tight">{name}</p>
          {showTag && tag && <span className="sa-pill">{tag}</span>}
        </div>
        <p className="sa-mute text-xs mt-1">
          Golf-MBTI: <span className="sa-ice font-semibold tracking-wide">{mbti}</span>
        </p>
        <div className="sa-bar mt-2 max-w-[220px]" aria-hidden="true">
          <span style={{ width: `${score}%` }} />
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <p className={`sa-num text-3xl leading-none ${isMedal ? 'sa-amb' : 'sa-ink'}`}>{score}</p>
      </div>
    </div>
  );
};

const Board: React.FC<{ label: string; leaders: Leader[]; showMedals?: boolean; showTag?: boolean }> = ({
  label,
  leaders,
  showMedals = false,
  showTag = false,
}) => (
  <section className="pb-16 sm:pb-20">
    <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
      <SectionLabel>{label}</SectionLabel>
      <Reveal>
        <div className="sa-panel sa-cut overflow-hidden">
          {leaders.map((leader, i) => (
            <LeaderRow key={`${leader.rank}-${i}`} leader={leader} showMedals={showMedals} showTag={showTag} />
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export const LeaderboardPage: React.FC<{ bare?: boolean }> = ({ bare = false }) => {
  useDarkPage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'Leaderboard | Sneaky Academy';
  }, []);

  const activeLeaders = celebLeaders;

  return (
    <div className="sa-dark min-h-screen relative">
      <div className="sa-dark-sky fixed inset-0 pointer-events-none z-0" />
      <div className="sa-dark-grid fixed inset-0 pointer-events-none z-0" />

      <div className="relative z-[1]">
        {!bare && <Header variant="dark" />}
        <main>

          {/* ── Hero ── */}
          <section className="pt-36 sm:pt-32 pb-8 sm:pb-10">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
              <h1 className="sa-hd" style={{ fontSize: 'clamp(3.25rem, 9vw, 7rem)' }}>
                Leaderboards
              </h1>
            </div>
          </section>

          {/* ── CTA: get on the board ── */}
          <section className="pb-14 sm:pb-16">
            <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
              <div className="sa-panel sa-panel--amber sa-cut flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 px-6 py-6 sm:px-8">
                <div>
                  <p className="sa-lbl sa-tag mb-3">Get on the board</p>
                  <p className="sa-hd text-2xl sm:text-3xl leading-tight">
                    Analyze a swing, earn your Swing Score.
                  </p>
                </div>
                <DownloadCTA dark className="sa-btn sa-btn--pri flex-shrink-0">
                  Download the app
                  <ArrowIcon />
                </DownloadCTA>
              </div>
            </div>
          </section>

          <Board label="Celebs & Pros Leaderboard" leaders={activeLeaders} showMedals showTag />
          <Board label="Good Good Leaderboard" leaders={goodGoodLeaders} />
          <Board label="Soccer Leaderboard" leaders={soccerLeaderboard} />

          {/* ── CTA ── */}
          <Reveal>
            <section className="border-t" style={{ borderColor: 'rgba(159,230,220,0.2)' }}>
              <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-14 sm:py-16">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <div>
                    <p className="sa-lbl sa-tag mb-3">Get on the board</p>
                    <p className="sa-hd" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}>
                      Analyze a swing, earn your Swing Score.
                    </p>
                  </div>
                  <DownloadCTA dark align="end" className="sa-btn sa-btn--pri">
                    Try the app free
                    <ArrowIcon />
                  </DownloadCTA>
                </div>
              </div>
            </section>
          </Reveal>

        </main>
        {!bare && <Footer variant="dark" />}
      </div>
    </div>
  );
};
