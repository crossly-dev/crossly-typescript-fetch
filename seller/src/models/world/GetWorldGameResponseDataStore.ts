import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameResponseDataStore {
  itemId: string;
  kind: GetWorldGameResponseDataStoreKindEnum;
  name: string;
  priceCents: number;
  onSale: boolean;
  owned: boolean;
}

export enum GetWorldGameResponseDataStoreKindEnum {
  Item = 'item',
  Pass = 'pass'
}

export function GetWorldGameResponseDataStoreFromJSON(json: any): GetWorldGameResponseDataStore {
  return GetWorldGameResponseDataStoreFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'kind': json['kind'],
    'name': json['name'],
    'priceCents': json['priceCents'],
    'onSale': json['onSale'],
    'owned': json['owned'],
  };
}

export function GetWorldGameResponseDataStoreToJSON(value?: GetWorldGameResponseDataStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'kind': value.kind,
    'name': value.name,
    'priceCents': value.priceCents,
    'onSale': value.onSale,
    'owned': value.owned,
  };
}

