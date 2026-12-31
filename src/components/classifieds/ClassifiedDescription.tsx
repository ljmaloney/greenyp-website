
import React from 'react';
import MarkdownView from '@/components/ui/markdown-view';

interface ClassifiedDescriptionProps {
  description: string;
}

const ClassifiedDescription = ({ description }: ClassifiedDescriptionProps) => {
  return (
    <div className="mb-8">
      <h3 className="text-xl font-semibold mb-4">Description</h3>
        <MarkdownView source={description} />
    </div>
  );
};

export default ClassifiedDescription;
