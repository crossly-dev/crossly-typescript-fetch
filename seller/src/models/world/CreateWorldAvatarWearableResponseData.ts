import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldAvatarWearableResponseData {
  id: string;
  sku: string;
  name: string;
  slot: string;
  tier: string;
  priceBaseUnits?: string | null;
  maxSupply?: number | null;
  active: boolean;
  published: boolean;
}

export function CreateWorldAvatarWearableResponseDataFromJSON(json: any): CreateWorldAvatarWearableResponseData {
  return CreateWorldAvatarWearableResponseDataFromJSONTyped(json, false);
}

export function CreateWorldAvatarWearableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAvatarWearableResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sku': json['sku'],
    'name': json['name'],
    'slot': json['slot'],
    'tier': json['tier'],
    'priceBaseUnits': !exists(json, 'priceBaseUnits') ? undefined : json['priceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'active': json['active'],
    'published': json['published'],
  };
}

export function CreateWorldAvatarWearableResponseDataToJSON(value?: CreateWorldAvatarWearableResponseData | null): any {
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
    'slot': value.slot,
    'tier': value.tier,
    'priceBaseUnits': value.priceBaseUnits,
    'maxSupply': value.maxSupply,
    'active': value.active,
    'published': value.published,
  };
}

