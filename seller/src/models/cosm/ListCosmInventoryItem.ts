import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmInventoryItem {
  ownershipId: string;
  cosmeticId: string;
  sku: string;
  name: string;
  slot: string;
  tier: string;
  acquiredVia: string;
  bound: boolean;
  editionNumber?: number | null;
  acquiredAt: Date;
  fusable: boolean;
}

export function ListCosmInventoryItemFromJSON(json: any): ListCosmInventoryItem {
  return ListCosmInventoryItemFromJSONTyped(json, false);
}

export function ListCosmInventoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmInventoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'cosmeticId': json['cosmeticId'],
    'sku': json['sku'],
    'name': json['name'],
    'slot': json['slot'],
    'tier': json['tier'],
    'acquiredVia': json['acquiredVia'],
    'bound': json['bound'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'acquiredAt': (new Date(json['acquiredAt'])),
    'fusable': json['fusable'],
  };
}

export function ListCosmInventoryItemToJSON(value?: ListCosmInventoryItem | null): any {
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
    'slot': value.slot,
    'tier': value.tier,
    'acquiredVia': value.acquiredVia,
    'bound': value.bound,
    'editionNumber': value.editionNumber,
    'acquiredAt': (value.acquiredAt.toISOString()),
    'fusable': value.fusable,
  };
}

