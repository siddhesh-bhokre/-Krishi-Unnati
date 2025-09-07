import React from 'react';
import { ICONS } from '../constants';
import type { CommunityForumViewTranslation } from '../lib/translations';

interface CommunityForumViewProps {
  t: CommunityForumViewTranslation;
}

export const CommunityForumView: React.FC<CommunityForumViewProps> = ({ t }) => {
  return (
    <div className="text-center max-w-2xl mx-auto mt-10">
        <div className="w-24 h-24 mx-auto text-[var(--primary)] opacity-50">
            {ICONS.community}
        </div>
        <h2 className="mt-6 text-3xl font-bold text-gray-800">{t.title}</h2>
        <p className="mt-4 text-lg text-gray-600">
            {t.description}
        </p>
    </div>
  );
};