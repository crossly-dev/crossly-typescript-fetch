import { exists, mapValues } from '../../runtime.ts';
export interface ListTcgCardsItem {
  /**
   * `<set>-<slug>`, lowercase. Stable forever (it names the NFT).
   */
  id: string;
  /**
   * Set code, e.g. `GH1`.
   */
  set: string;
  /**
   * Collector number within the set.
   */
  no: number;
  name: string;
  /**
   * Game-defined type (hunter, move, ...).
   */
  type: string;
  rarity: ListTcgCardsItemRarityEnum;
  /**
   * Faction / colour / house, when the game has them.
   */
  faction?: string | null;
  /**
   * Rules text, one line per paragraph -- what the card frame prints.
   */
  text: Array<string>;
  /**
   * Flavour line, optional.
   */
  flavor?: string | null;
  /**
   * Art: a path inside the package (creator games) or our CDN key.
   */
  art?: string | null;
}

export enum ListTcgCardsItemRarityEnum {
  Common = 'common',
  Uncommon = 'uncommon',
  Rare = 'rare',
  Legendary = 'legendary'
}

export function ListTcgCardsItemFromJSON(json: any): ListTcgCardsItem {
  return ListTcgCardsItemFromJSONTyped(json, false);
}

export function ListTcgCardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'set': json['set'],
    'no': json['no'],
    'name': json['name'],
    'type': json['type'],
    'rarity': json['rarity'],
    'faction': !exists(json, 'faction') ? undefined : json['faction'],
    'text': json['text'],
    'flavor': !exists(json, 'flavor') ? undefined : json['flavor'],
    'art': !exists(json, 'art') ? undefined : json['art'],
  };
}

export function ListTcgCardsItemToJSON(value?: ListTcgCardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'set': value.set,
    'no': value.no,
    'name': value.name,
    'type': value.type,
    'rarity': value.rarity,
    'faction': value.faction,
    'text': value.text,
    'flavor': value.flavor,
    'art': value.art,
  };
}

