import { exists, mapValues } from '../../runtime.ts';
export interface CreatorCardSetResponseDataDraftCards {
  slug: string;
  name: string;
  type: string;
  rarity: CreatorCardSetResponseDataDraftCardsRarityEnum;
  /**
   * Rules text, one line per paragraph (through the text filter on save).
   */
  text: Array<string>;
  flavor?: string | null;
  power: number;
  draw: number;
  guard: number;
  /**
   * Uploaded art (quarantined until the version is approved). Only the art upload sets it. On a draft SAVE:
   * `art` absent = keep the stored art; `art: null` = clear it; a value = keep the stored art (a save can never point
   * art at another file, so a value is read as "keep", which keeps clients that send the card as read working).
   */
  art?: { [key: string]: any; } | null;
}

export enum CreatorCardSetResponseDataDraftCardsRarityEnum {
  Common = 'common',
  Uncommon = 'uncommon',
  Rare = 'rare',
  Legendary = 'legendary'
}

export function CreatorCardSetResponseDataDraftCardsFromJSON(json: any): CreatorCardSetResponseDataDraftCards {
  return CreatorCardSetResponseDataDraftCardsFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'type': json['type'],
    'rarity': json['rarity'],
    'text': json['text'],
    'flavor': !exists(json, 'flavor') ? undefined : json['flavor'],
    'power': json['power'],
    'draw': json['draw'],
    'guard': json['guard'],
    'art': !exists(json, 'art') ? undefined : json['art'],
  };
}

export function CreatorCardSetResponseDataDraftCardsToJSON(value?: CreatorCardSetResponseDataDraftCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'type': value.type,
    'rarity': value.rarity,
    'text': value.text,
    'flavor': value.flavor,
    'power': value.power,
    'draw': value.draw,
    'guard': value.guard,
    'art': value.art,
  };
}

