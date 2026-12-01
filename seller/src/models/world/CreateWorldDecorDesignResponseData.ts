import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldDecorDesignResponseData {
  id: string;
  sku: string;
  name: string;
  slot: string;
  unlocksKey?: string | null;
  unlocksValue?: string | null;
  priceBaseUnits?: string | null;
  maxSupply?: number | null;
  active: boolean;
}

export function CreateWorldDecorDesignResponseDataFromJSON(json: any): CreateWorldDecorDesignResponseData {
  return CreateWorldDecorDesignResponseDataFromJSONTyped(json, false);
}

export function CreateWorldDecorDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'sku': json['sku'],
    'name': json['name'],
    'slot': json['slot'],
    'unlocksKey': !exists(json, 'unlocksKey') ? undefined : json['unlocksKey'],
    'unlocksValue': !exists(json, 'unlocksValue') ? undefined : json['unlocksValue'],
    'priceBaseUnits': !exists(json, 'priceBaseUnits') ? undefined : json['priceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'active': json['active'],
  };
}

export function CreateWorldDecorDesignResponseDataToJSON(value?: CreateWorldDecorDesignResponseData | null): any {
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
    'unlocksKey': value.unlocksKey,
    'unlocksValue': value.unlocksValue,
    'priceBaseUnits': value.priceBaseUnits,
    'maxSupply': value.maxSupply,
    'active': value.active,
  };
}

