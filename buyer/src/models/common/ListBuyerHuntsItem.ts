import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerHuntsItem {
  id: string;
  name: string;
  mode: string;
  maxPriceCents: number;
  buysLeft: number;
  status: string;
}

export function ListBuyerHuntsItemFromJSON(json: any): ListBuyerHuntsItem {
  return ListBuyerHuntsItemFromJSONTyped(json, false);
}

export function ListBuyerHuntsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerHuntsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'mode': json['mode'],
    'maxPriceCents': json['maxPriceCents'],
    'buysLeft': json['buysLeft'],
    'status': json['status'],
  };
}

export function ListBuyerHuntsItemToJSON(value?: ListBuyerHuntsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'mode': value.mode,
    'maxPriceCents': value.maxPriceCents,
    'buysLeft': value.buysLeft,
    'status': value.status,
  };
}

