import { profileData } from '@/data/profile';

/** Opens the CV in a new tab, where it can be read, printed or saved. */
export default function CvLink({ className }: { className: string }) {
  return (
    <a href={profileData.cvUrl} target="_blank" rel="noopener noreferrer" className={className}>
      View my CV (PDF)
    </a>
  );
}
