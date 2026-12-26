import { CaseStudyLayout } from '@/components/case-study/CaseStudyLayout';
import { hero } from '@/content/case-studies/case-sheet-builder';
import { BuilderSections } from '@/sections/case-sheet-builder/BuilderSections';
import { ClosingSections } from '@/sections/case-sheet-builder/ClosingSections';
import { ExperienceSections } from '@/sections/case-sheet-builder/ExperienceSections';
import { OriginSections } from '@/sections/case-sheet-builder/OriginSections';

export default function CaseSheetBuilderPage() {
  return (
    <CaseStudyLayout title="Case Sheet Builder" hero={hero}>
      <OriginSections />
      <BuilderSections />
      <ExperienceSections />
      <ClosingSections />
    </CaseStudyLayout>
  );
}
