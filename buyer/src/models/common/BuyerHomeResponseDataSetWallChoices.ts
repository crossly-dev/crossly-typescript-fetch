import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataSetWallChoices {
  key: string;
  title: string;
  owned: number;
  total: number;
}

export function BuyerHomeResponseDataSetWallChoicesFromJSON(json: any): BuyerHomeResponseDataSetWallChoices {
  return BuyerHomeResponseDataSetWallChoicesFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataSetWallChoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataSetWallChoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'owned': json['owned'],
    'total': json['total'],
  };
}

export function BuyerHomeResponseDataSetWallChoicesToJSON(value?: BuyerHomeResponseDataSetWallChoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'owned': value.owned,
    'total': value.total,
  };
}

