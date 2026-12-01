import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGameShelfResponseDataCards {
  designId: string;
  name: string;
  priceBaseUnits: string;
  maxSupply?: number | null;
  minted: number;
  active: boolean;
  imageUrl?: string | null;
  cardId: string;
  rarity: GetTcgCreatorGameShelfResponseDataCardsRarityEnum;
}

export enum GetTcgCreatorGameShelfResponseDataCardsRarityEnum {
  Common = 'common',
  Uncommon = 'uncommon',
  Rare = 'rare',
  Legendary = 'legendary'
}

export function GetTcgCreatorGameShelfResponseDataCardsFromJSON(json: any): GetTcgCreatorGameShelfResponseDataCards {
  return GetTcgCreatorGameShelfResponseDataCardsFromJSONTyped(json, false);
}

export function GetTcgCreatorGameShelfResponseDataCardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameShelfResponseDataCards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'designId': json['designId'],
    'name': json['name'],
    'priceBaseUnits': json['priceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'minted': json['minted'],
    'active': json['active'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'cardId': json['cardId'],
    'rarity': json['rarity'],
  };
}

export function GetTcgCreatorGameShelfResponseDataCardsToJSON(value?: GetTcgCreatorGameShelfResponseDataCards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'designId': value.designId,
    'name': value.name,
    'priceBaseUnits': value.priceBaseUnits,
    'maxSupply': value.maxSupply,
    'minted': value.minted,
    'active': value.active,
    'imageUrl': value.imageUrl,
    'cardId': value.cardId,
    'rarity': value.rarity,
  };
}

