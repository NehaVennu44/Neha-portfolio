import { CaseStudyLayout } from '@/components/case-study/CaseStudyLayout';
import { hero } from '@/content/case-studies/stylo-space';
import { ClosingSections } from '@/sections/stylo-space/ClosingSections';
import { StructureSections } from '@/sections/stylo-space/StructureSections';
import { WorkflowSections } from '@/sections/stylo-space/WorkflowSections';

export default function StyloSpacePage() {
  return (
    <CaseStudyLayout title="Stylo Space" hero={hero}>
      <StructureSections />
      <WorkflowSections />
      <ClosingSections />
    </CaseStudyLayout>
  );
}
