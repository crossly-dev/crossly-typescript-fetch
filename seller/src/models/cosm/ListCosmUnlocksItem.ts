import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmUnlocksItem {
  key: string;
  value: string;
  sku: string;
  name: string;
}

export function ListCosmUnlocksItemFromJSON(json: any): ListCosmUnlocksItem {
  return ListCosmUnlocksItemFromJSONTyped(json, false);
}

export function ListCosmUnlocksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmUnlocksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'value': json['value'],
    'sku': json['sku'],
    'name': json['name'],
  };
}

export function ListCosmUnlocksItemToJSON(value?: ListCosmUnlocksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'value': value.value,
    'sku': value.sku,
    'name': value.name,
  };
}

