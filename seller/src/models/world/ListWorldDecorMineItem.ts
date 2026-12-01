import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldDecorMineItem {
  ownershipId: string;
  cosmeticId: string;
  sku: string;
  name: string;
  surface: ListWorldDecorMineItemSurfaceEnum;
  slot: string;
  tier: string;
  acquiredVia: string;
  bound: boolean;
  editionNumber?: number | null;
  maxSupply?: number | null;
  acquiredAt: string;
  previewImageUrl?: string | null;
  tint?: string | null;
  unlocksKey?: string | null;
  unlocksValue?: string | null;
  mintState: ListWorldDecorMineItemMintStateEnum;
  mintAddress?: string | null;
  /**
   * Can be minted now: held, unbound, and the mint service is on.
   */
  mintable: boolean;
}

export enum ListWorldDecorMineItemSurfaceEnum {
  Home = 'home',
  Shop = 'shop',
  Street = 'street',
  Avatar = 'avatar',
  Stall = 'stall'
}/**
*/
export enum ListWorldDecorMineItemMintStateEnum {
  Held = 'held',
  Minting = 'minting',
  Minted = 'minted'
}

export function ListWorldDecorMineItemFromJSON(json: any): ListWorldDecorMineItem {
  return ListWorldDecorMineItemFromJSONTyped(json, false);
}

export function ListWorldDecorMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
    'sku': json['sku'],
    'name': json['name'],
    'surface': json['surface'],
    'slot': json['slot'],
    'tier': json['tier'],
    'acquiredVia': json['acquiredVia'],
    'bound': json['bound'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'acquiredAt': json['acquiredAt'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'unlocksKey': !exists(json, 'unlocksKey') ? undefined : json['unlocksKey'],
    'unlocksValue': !exists(json, 'unlocksValue') ? undefined : json['unlocksValue'],
    'mintState': json['mintState'],
    'mintAddress': !exists(json, 'mintAddress') ? undefined : json['mintAddress'],
    'mintable': json['mintable'],
  };
}

export function ListWorldDecorMineItemToJSON(value?: ListWorldDecorMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'cosmeticId': value.cosmeticId,
    'sku': value.sku,
    'name': value.name,
    'surface': value.surface,
    'slot': value.slot,
    'tier': value.tier,
    'acquiredVia': value.acquiredVia,
    'bound': value.bound,
    'editionNumber': value.editionNumber,
    'maxSupply': value.maxSupply,
    'acquiredAt': value.acquiredAt,
    'previewImageUrl': value.previewImageUrl,
    'tint': value.tint,
    'unlocksKey': value.unlocksKey,
    'unlocksValue': value.unlocksValue,
    'mintState': value.mintState,
    'mintAddress': value.mintAddress,
    'mintable': value.mintable,
  };
}

