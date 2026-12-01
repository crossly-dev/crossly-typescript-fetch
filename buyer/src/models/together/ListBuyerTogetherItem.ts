import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerTogetherItem {
  code: string;
  name: string;
  endsAt: string;
}

export function ListBuyerTogetherItemFromJSON(json: any): ListBuyerTogetherItem {
  return ListBuyerTogetherItemFromJSONTyped(json, false);
}

export function ListBuyerTogetherItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTogetherItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'name': json['name'],
    'endsAt': json['endsAt'],
  };
}

export function ListBuyerTogetherItemToJSON(value?: ListBuyerTogetherItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'name': value.name,
    'endsAt': value.endsAt,
  };
}

