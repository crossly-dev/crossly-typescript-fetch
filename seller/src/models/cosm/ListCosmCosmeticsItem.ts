import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmCosmeticsItem {
  id: string;
  sku: string;
  name: string;
  description?: string | null;
  slot: string;
  tier: string;
  priceCents?: number | null;
  priceBaseUnits?: string | null;
  minStakeTenureDays?: number | null;
  maxSupply?: number | null;
  mintedCount: number;
  fusable: boolean;
  previewImageUrl?: string | null;
  unlocksKey?: string | null;
  unlocksValue?: string | null;
}

export function ListCosmCosmeticsItemFromJSON(json: any): ListCosmCosmeticsItem {
  return ListCosmCosmeticsItemFromJSONTyped(json, false);
}

export function ListCosmCosmeticsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmCosmeticsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sku': json['sku'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'slot': json['slot'],
    'tier': json['tier'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'priceBaseUnits': !exists(json, 'priceBaseUnits') ? undefined : json['priceBaseUnits'],
    'minStakeTenureDays': !exists(json, 'minStakeTenureDays') ? undefined : json['minStakeTenureDays'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'mintedCount': json['mintedCount'],
    'fusable': json['fusable'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'unlocksKey': !exists(json, 'unlocksKey') ? undefined : json['unlocksKey'],
    'unlocksValue': !exists(json, 'unlocksValue') ? undefined : json['unlocksValue'],
  };
}

export function ListCosmCosmeticsItemToJSON(value?: ListCosmCosmeticsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'sku': value.sku,
    'name': value.name,
    'description': value.description,
    'slot': value.slot,
    'tier': value.tier,
    'priceCents': value.priceCents,
    'priceBaseUnits': value.priceBaseUnits,
    'minStakeTenureDays': value.minStakeTenureDays,
    'maxSupply': value.maxSupply,
    'mintedCount': value.mintedCount,
    'fusable': value.fusable,
    'previewImageUrl': value.previewImageUrl,
    'unlocksKey': value.unlocksKey,
    'unlocksValue': value.unlocksValue,
  };
}

