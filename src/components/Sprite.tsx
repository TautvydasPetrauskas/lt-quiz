'use client';

import { useEffect, useRef, useState } from 'react';

import type { SpriteId } from '@/content/sprites';
import { cn } from '@/lib/cn';

/**
 * Vienintelis būdas rodyti objekto paveikslėlį.
 * public/sprites/<id>.webp; kol failo nėra — emoji placeholder (assets.md), kad UI darbas nelauktų.
 * Dydį nustato tėvas per className (pvz. `size-16`) — paveikslėlis užpildo dėžutę.
 */
const PLACEHOLDER: Record<SpriteId, string> = {
  apple: '🍎',
  pear: '🍐',
  banana: '🍌',
  strawberry: '🍓',
  cat: '🐱',
  dog: '🐶',
  duck: '🦆', // ne 🐤 — tai viščiukas (mažoji 2026-12-14: „čia viščiukas?“)
  fish: '🐟',
  ladybug: '🐞',
  ball: '⚽',
  balloon: '🎈',
  car: '🚗',
  star: '⭐',
  flower: '🌸',
  mushroom: '🍄',
  leaf: '🍁',
  teddy: '🧸',
  bed: '🛏️',
  chair: '🪑',
  bowl: '🥣',
  frog: '🐸',
  lollipop: '🍭',
  cupcake: '🧁',
  cookie: '🍪',
  candy: '🍬',
  croissant: '🥐',
  alarm: '⏰',
  kindergarten: '🏫',
  egg: '🥚',
  hatchling: '🐣',
  chick: '🐥',
  hen: '🐔',
  baby: '👶',
  girl: '👧',
  mom: '👩',
  grandma: '👵',
  spring: '🌷',
  summer: '☀️',
  autumn: '🍂',
  winter: '⛄',
  seed: '🌰',
  sprout: '🌱',
  sunflower: '🌻',
  cloud: '☁️',
  rain: '🌧️',
  rainbow: '🌈',
  pie: '🥧',
  wheat: '🌾',
  bread: '🍞',
  sandwich: '🥪',
  cow: '🐄',
  horse: '🐴',
  pig: '🐷',
  sheep: '🐑',
  goat: '🐐',
  rabbit: '🐇',
  fox: '🦊',
  wolf: '🐺',
  hare: '🐰',
  hedgehog: '🦔',
  squirrel: '🐿️',
  deer: '🦌',
  boar: '🐗',
  bear: '🐻',
  stork: '🐦',
  tit: '🐦',
  calf: '🐮',
  foal: '🐎',
  piglet: '🐖',
  lamb: '🐑',
  foxcub: '🦊',
  kid: '🐐',
  maple: '🌳',
  oak: '🌳',
  birch: '🌳',
  spruce: '🌲',
  pine: '🌲',
  linden: '🌳',
  chestnut: '🌳',
  rowan: '🌳',
  appletree: '🌳',
  oakleaf: '🍂',
  mapleleaf: '🍁',
  acorn: '🌰',
  cone: '🌲',
  conker: '🌰',
  mapleseed: '🍃',
  badger: '🦡',
  marten: '🐿️',
  pigeon: '🕊️',
  magpie: '🐦‍⬛',
  bullfinch: '🐦',
  chaffinch: '🐦',
  lark: '🐦',
  heron: '🐦',
  crane: '🐦',
  eagle: '🦅',
  ostrich: '🐦',
  parrot: '🦜',
  flamingo: '🦩',
  peacock: '🦚',
  pelican: '🐦',
  crab: '🦀',
  carp: '🐟',
  catfish: '🐟',
  crayfish: '🦞',
  whale: '🐋',
  dolphin: '🐬',
  shark: '🦈',
  octopus: '🐙',
  jellyfish: '🪼',
  starfish: '⭐',
  seahorse: '🐴',
  turtle: '🐢',
  snail: '🐌',
  spider: '🕷️',
  worm: '🪱',
  mosquito: '🦟',
  fly: '🪰',
  stagbeetle: '🪲',
  potatobeetle: '🪲',
  tick: '🕷️',
  hippo: '🦛',
  rhino: '🦏',
  panda: '🐼',
  koala: '🐨',
  otter: '🦦',
  beaver: '🦫',
  elk: '🫎',
  lynx: '🐈',
  bat: '🦇',
  mouse: '🐭',
  mole: '🐾',
  cuckoo: '🐦',
  woodpecker: '🐦',
  owl: '🦉',
  swallow: '🐦',
  starling: '🐦',
  sparrow: '🐦',
  crow: '🐦‍⬛',
  swan: '🦢',
  goose: '🪿',
  rooster: '🐓',
  bee: '🐝',
  wasp: '🐝',
  bumblebee: '🐝',
  butterfly: '🦋',
  dragonfly: '🪰',
  ant: '🐜',
  grasshopper: '🦗',
  caterpillar: '🐛',
  lizard: '🦎',
  grasssnake: '🐍',
  adder: '🐍',
  tadpole: '🐸',
  pike: '🐟',
  perch: '🐟',
  elephant: '🐘',
  giraffe: '🦒',
  lion: '🦁',
  monkey: '🐒',
  penguin: '🐧',
  kangaroo: '🦘',
  zebra: '🦓',
  polarbear: '🐻‍❄️',
  camel: '🐫',
  seal: '🦭',
  crocodile: '🐊',
  tiger: '🐯',
  puppy: '🐶',
  kitten: '🐱',
  wolfcub: '🐺',
  bearcub: '🐻',
  leveret: '🐰',
  fawn: '🦌',
  boarlet: '🐗',
  duckling: '🐥',
  gosling: '🐥',
  pinecone: '🌰',
  rowanberry: '🍒',
  catkin: '🌾',
  lindenflower: '🌼',
  hazel: '🌳',
  lilac: '💜',
  birdcherry: '🌳',
  dandelion: '🌼',
  clover: '☘️',
  hepatica: '🪻',
  tulip: '🌷',
  hazelnut: '🌰',
  barn: '🛖',
  forest: '🌲',
  pond: '💧',
  globe: '🌍',
  iceberg: '🧊',
  desert: '🏜️',
  den: '💤',
  feeder: '🏠',
  flock: '🕊️',
  airplane: '✈️',
  helicopter: '🚁',
  hotairballoon: '🎈',
  automobile: '🚗',
  bus: '🚌',
  bicycle: '🚲',
  train: '🚆',
  motorcycle: '🏍️',
  tractor: '🚜',
  ship: '🚢',
  boat: '🛶',
  sailboat: '⛵',
  road: '🛣️',
  sea: '🌊',
  stone: '🪨',
  snowflake: '❄️',
  hammer: '🔨',
  key: '🔑',
  coin: '🪙',
  spoon: '🥄',
  anchor: '⚓',
  feather: '🪶',
  stick: '🪵',
  nail: '📌',
  paperclip: '📎',
  magnet: '🧲',
  newspaper: '📰',
  cardboard: '📦',
  notebook: '📓',
  plasticbottle: '🧴',
  yogurt: '🥛',
  plasticbag: '🛍️',
  glassbottle: '🍾',
  jar: '🫙',
  bananapeel: '🍌',
  applecore: '🍏',
  eggshell: '🥚',
  dice: '🎲',
  toyblock: '🧱',
  giftbox: '🎁',
  orange: '🍊',
  icecube: '🧊',
  snowball: '⚪',
  firefighter: '👨‍🚒',
  doctor: '👩‍⚕️',
  chef: '👨‍🍳',
  builder: '👷',
  gardener: '👩‍🌾',
  police: '👮',
  extinguisher: '🧯',
  firetruck: '🚒',
  stethoscope: '🩺',
  thermometer: '🌡️',
  pot: '🍲',
  fryingpan: '🍳',
  brick: '🧱',
  wateringcan: '🚿',
  shovel: '🪏',
  policecar: '🚓',
  whistle: '📯',
  carrot: '🥕',
  cucumber: '🥒',
  donut: '🍩',
  chocolate: '🍫',
  lemonade: '🥤',
  tap: '🚰',
  soap: '🧼',
  towel: '🧻',
};

/** Kurių failų nėra — kad 404 nekartotume kiekvienam objektui (20 obuolių = 1 užklausa). */
const missing = new Set<SpriteId>();

export const spriteSrc = (id: SpriteId) => `/sprites/${id}.webp`;
export const isSpriteMissing = (id: SpriteId) => missing.has(id);
export const markSpriteMissing = (id: SpriteId) => missing.add(id);

type Props = { id: SpriteId; className?: string };

export function Sprite({ id, className }: Props) {
  const [failed, setFailed] = useState(() => missing.has(id));
  const imgRef = useRef<HTMLImageElement>(null);

  const fail = () => {
    missing.add(id);
    setFailed(true);
  };

  // SSR: 404 gali įvykti dar prieš hidrataciją — tada onError nesuveikia. Patikrinam po mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0) {
      missing.add(id);
      setFailed(true);
    }
  }, [id]);

  if (failed) {
    return (
      <span
        aria-hidden
        className={cn(
          '[container-type:size] inline-flex size-16 items-center justify-center leading-none',
          className,
        )}
      >
        {/* emoji ~80 % dėžutės — kaip sugeneruotų paveikslėlių objektas */}
        <span className="text-[80cqmin]">{PLACEHOLDER[id]}</span>
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- statiniai webp, next/image čia nereikalingas
    <img
      src={spriteSrc(id)}
      alt=""
      draggable={false}
      decoding="async"
      className={cn('size-16 object-contain', className)}
      ref={imgRef}
      onError={fail}
    />
  );
}
