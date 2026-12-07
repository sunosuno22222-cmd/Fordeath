import React, { useMemo } from 'react';
import { generateTwinHeartsLines } from '../utils/romanticAsciiEngines';
import { AsciiHeart } from './AsciiHeart';

export const AsciiTwinHearts: React.FC = () => {
  const lines = useMemo(() => generateTwinHeartsLines(), []);

  return (
    <AsciiHeart
      lines={lines}
      preClassName="ascii-drawing-pre"
      ariaLabel="Dois corações em arte ASCII pulsando juntos"
    />
  );
};
