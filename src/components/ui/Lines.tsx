import { Fragment } from 'react';

interface LinesProps {
  text: string;
  /** Keep the breaks at every width instead of only at full desktop width. */
  always?: boolean;
}

/** Renders "\n" as the line breaks used in the design. */
export function Lines({ text, always = false }: LinesProps) {
  return text.split('\n').map((line, index) => (
    <Fragment key={line}>
      {index > 0 && (
        <>
          {' '}
          <br className={always ? undefined : 'hidden art:inline'} />
        </>
      )}
      {line}
    </Fragment>
  ));
}
