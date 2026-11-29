import { NumberTile } from '@/components/NumberTile';
import { Shape } from '@/components/Shape';

/** Temų ikonos — piešiamos tais pačiais elementais kaip užduotys (skaičiai šriftu, figūros SVG). */
export function TopicIcon({ icon }: { icon: string }) {
  if (icon.startsWith('emoji:')) {
    return (
      <span className="text-5xl leading-none md:text-6xl" aria-hidden>
        {icon.slice('emoji:'.length)}
      </span>
    );
  }
  switch (icon) {
    case 'topic-numbers':
      return (
        <span className="flex gap-1">
          {[1, 2, 3].map((n) => (
            <NumberTile key={n} value={n} className="text-5xl md:text-6xl" />
          ))}
        </span>
      );
    case 'topic-plus-minus':
      return <span className="text-5xl leading-none font-black md:text-6xl">+ −</span>;
    case 'topic-shapes':
      return (
        <span className="flex gap-2">
          <Shape shape="triangle" color="yellow" className="size-12 md:size-16" />
          <Shape shape="square" color="blue" className="size-12 md:size-16" />
          <Shape shape="circle" color="red" className="size-12 md:size-16" />
        </span>
      );
    default:
      return (
        <span className="flex gap-2">
          <Shape shape="star" color="yellow" className="size-12 md:size-16" />
          <Shape shape="heart" color="red" className="size-12 md:size-16" />
        </span>
      );
  }
}
