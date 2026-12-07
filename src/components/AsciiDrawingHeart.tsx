import React, { useMemo } from 'react';
import { generateDrawingHeartLines } from '../data/asciiAssets';
import { AsciiHeart } from './AsciiHeart';

export const AsciiDrawingHeart: React.FC = () => {
  const lines = useMemo(() => generateDrawingHeartLines(), []);

  return (
    <AsciiHeart
      lines={lines}
      preClassName="ascii-drawing-pre"
      ariaLabel="Coração estilizado em arte ASCII pulsando"
    />
  );
};
