import '../base';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { GolfTIPage } from '../../components/GolfTIPage';
import { NextChrome } from '../NextChrome';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <NextChrome current="golfti">
      <GolfTIPage bare />
    </NextChrome>
  </React.StrictMode>
);
