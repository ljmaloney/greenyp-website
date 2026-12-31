
import React, { useState } from 'react';
import MarkdownView from '@/components/ui/markdown-view';

interface BusinessDescriptionProps {
  narrative: string;
  maxLength?: number;
}

const BusinessDescription = ({ narrative, maxLength = 150 }: BusinessDescriptionProps) => {
  const [isNarrativeExpanded, setIsNarrativeExpanded] = useState(false);
  const shortNarrative = narrative.substring(0, maxLength)+"..."||' ';

  if (!narrative) {
    return null;
  }

  const shouldTruncateNarrative = narrative.length > maxLength;

  return (
    <div className="text-gray-600 mt-2" data-color-mode="light">
      {shouldTruncateNarrative && !isNarrativeExpanded ? (
        <div>
            <MarkdownView source={shortNarrative} />
          <button
            onClick={() => setIsNarrativeExpanded(!isNarrativeExpanded)}
            className="text-greenyp-600 hover:text-greenyp-700 text-sm underline"
          >
            more
          </button>
        </div>
      ) : (
        <>
          <MarkdownView source={narrative} />
          {shouldTruncateNarrative && (
            <button
              onClick={() => setIsNarrativeExpanded(!isNarrativeExpanded)}
              className="text-greenyp-600 hover:text-greenyp-700 text-sm mt-1"
            >
              Show less
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default BusinessDescription;
