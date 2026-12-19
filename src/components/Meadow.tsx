import { Sprite } from './Sprite';

export function Meadow() {
  return (
    <div aria-hidden className="meadow pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Sprite
        id="cloud"
        className="absolute top-[12%] left-[5%] size-[16vw] max-w-48 -rotate-6 opacity-60"
      />
      <Sprite
        id="cloud"
        className="absolute top-[24%] right-[4%] size-[12vw] max-w-40 rotate-6 opacity-60"
      />
      <div className="absolute -bottom-[20%] -left-[25%] h-[45%] w-full rotate-6 rounded-[50%] bg-hill" />
      <div className="absolute -right-[22%] -bottom-[20%] h-[42%] w-full -rotate-6 rounded-[50%] bg-grass" />
      <Sprite
        id="flower"
        className="absolute bottom-[6%] left-[6%] size-[12vw] max-w-32 -rotate-12"
      />
      <Sprite
        id="ladybug"
        className="absolute right-[8%] bottom-[5%] size-[10vw] max-w-28 rotate-12"
      />
    </div>
  );
}
