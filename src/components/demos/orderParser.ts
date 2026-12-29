// A small order reader written for this demo. The ShopVoice app has its own, fuller version.

interface Item {
  name: string;
  words: string[];
  unit: string;
  /** Rupees per unit. Sample prices. */
  price: number;
}

export interface OrderLine {
  text: string;
  item: string | null;
  qty: number | null;
  unit: string | null;
  amount: number | null;
  /** Why a person has to check this line, or null when it is clear. */
  problem: string | null;
}

export const ITEMS: Item[] = [
  { name: 'Onion', words: ['kaanda', 'kanda', 'pyaaz', 'pyaz', 'onion', 'onions'], unit: 'kg', price: 40 },
  { name: 'Potato', words: ['batata', 'aloo', 'alu', 'potato', 'potatoes'], unit: 'kg', price: 30 },
  { name: 'Tomato', words: ['tamatar', 'tomato', 'tomatoes'], unit: 'kg', price: 35 },
  { name: 'Rice', words: ['chawal', 'rice'], unit: 'kg', price: 60 },
  { name: 'Sugar', words: ['cheeni', 'chini', 'shakkar', 'sugar'], unit: 'kg', price: 45 },
  { name: 'Milk', words: ['doodh', 'dudh', 'milk'], unit: 'litre', price: 56 },
];

const NUMBERS = new Map<string, number>([
  ['paav', 0.25], ['pav', 0.25], ['aadha', 0.5], ['adha', 0.5], ['half', 0.5], ['paune', 0.75],
  ['ek', 1], ['one', 1], ['sava', 1.25], ['sawa', 1.25], ['dedh', 1.5], ['derh', 1.5],
  ['do', 2], ['two', 2], ['dhai', 2.5], ['dhaai', 2.5], ['teen', 3], ['three', 3],
  ['char', 4], ['chaar', 4], ['four', 4], ['paanch', 5], ['panch', 5], ['five', 5],
]);

/** Spoken unit -> the unit used for prices, and how many of those it is worth. */
const UNITS = new Map<string, [string, number]>([
  ['kilo', ['kg', 1]], ['kg', ['kg', 1]],
  ['gram', ['kg', 0.001]], ['grams', ['kg', 0.001]], ['gm', ['kg', 0.001]], ['g', ['kg', 0.001]],
  ['litre', ['litre', 1]], ['liter', ['litre', 1]], ['l', ['litre', 1]],
  ['ml', ['litre', 0.001]],
]);

function readLine(text: string): OrderLine {
  // "2kg" -> "2 kg"
  const words = text.toLowerCase().replace(/(\d)([a-z])/g, '$1 $2').split(/\s+/);

  const items = ITEMS.filter(item => item.words.some(word => words.includes(word)));
  const numbers = words
    .map(word => (/^\d+(\.\d+)?$/.test(word) ? Number(word) : NUMBERS.get(word)))
    .filter((n): n is number => n !== undefined);
  const spokenUnit = words.map(word => UNITS.get(word)).find(unit => unit !== undefined);

  const item = items.length === 1 ? items[0] : null;
  const unit = spokenUnit?.[0] ?? item?.unit ?? null;
  const spoken = numbers.length === 1 ? numbers[0] : null;
  const qty = spoken === null ? null : Number((spoken * (spokenUnit?.[1] ?? 1)).toFixed(3));

  let problem: string | null = null;
  if (items.length > 1) problem = 'More than one item in this line';
  else if (!item) problem = 'Item not in the list';
  else if (numbers.length > 1) problem = 'More than one quantity';
  else if (!qty) problem = 'How much?';
  else if (unit !== item.unit) problem = `Sold by the ${item.unit}`;

  return {
    text,
    item: item?.name ?? null,
    qty,
    unit,
    amount: !problem && item && qty ? item.price * qty : null,
    problem,
  };
}

export function readOrder(text: string): OrderLine[] {
  return text
    .split(/[,\n।]|\baur\b|\band\b/i)
    .map(part => part.trim())
    .filter(Boolean)
    .map(readLine);
}
