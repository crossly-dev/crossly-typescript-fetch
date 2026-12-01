import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGameResponseDataCards {
  art?: string | null;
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
  rarity: GetTcgCreatorGameResponseDataCardsRarityEnum;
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
  data?: { [key: string]: any; } | null;
}

export enum GetTcgCreatorGameResponseDataCardsRarityEnum {
  Common = 'common',
  Uncommon = 'uncommon',
  Rare = 'rare',
  Legendary = 'legendary'
}

export function GetTcgCreatorGameResponseDataCardsFromJSON(json: any): GetTcgCreatorGameResponseDataCards {
  return GetTcgCreatorGameResponseDataCardsFromJSONTyped(json, false);
}

export function GetTcgCreatorGameResponseDataCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponseDataCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'art': !exists(json, 'art') ? undefined : json['art'],
    'id': json['id'],
    'set': json['set'],
    'no': json['no'],
    'name': json['name'],
    'type': json['type'],
    'rarity': json['rarity'],
    'faction': !exists(json, 'faction') ? undefined : json['faction'],
    'text': json['text'],
    'flavor': !exists(json, 'flavor') ? undefined : json['flavor'],
    'data': !exists(json, 'data') ? undefined : json['data'],
  };
}

export function GetTcgCreatorGameResponseDataCardsToJSON(value?: GetTcgCreatorGameResponseDataCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'art': value.art,
    'id': value.id,
    'set': value.set,
    'no': value.no,
    'name': value.name,
    'type': value.type,
    'rarity': value.rarity,
    'faction': value.faction,
    'text': value.text,
    'flavor': value.flavor,
    'data': value.data,
  };
}

