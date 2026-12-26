import { CaseStudyLayout } from '@/components/case-study/CaseStudyLayout';
import { hero } from '@/content/case-studies/heydu';
import { CampusSections } from '@/sections/heydu/CampusSections';
import { ClosingSections } from '@/sections/heydu/ClosingSections';
import { CrapSections } from '@/sections/heydu/CrapSections';

export default function HeyduPage() {
  return (
    <CaseStudyLayout title="Heydu" hero={hero}>
      <CampusSections />
      <CrapSections />
      <ClosingSections />
    </CaseStudyLayout>
  );
}
