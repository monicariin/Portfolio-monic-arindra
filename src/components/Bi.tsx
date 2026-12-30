import type { BiText } from '@/data/portfolio';

export function Bi({ en, id }: BiText) {
  return (
    <>
      <span lang="en">{en}</span>
      <span lang="id">{id}</span>
    </>
  );
}
