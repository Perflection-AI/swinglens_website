import '../base';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { LeaderboardPage } from '../../components/LeaderboardPage';
import { NextChrome } from '../NextChrome';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NextChrome current="leaderboard">
      <LeaderboardPage bare />
    </NextChrome>
  </React.StrictMode>
);
