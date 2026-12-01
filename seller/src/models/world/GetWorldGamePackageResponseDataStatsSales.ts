import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGamePackageResponseDataStatsSales {
  itemId: string;
  sold: number;
}

export function GetWorldGamePackageResponseDataStatsSalesFromJSON(json: any): GetWorldGamePackageResponseDataStatsSales {
  return GetWorldGamePackageResponseDataStatsSalesFromJSONTyped(json, false);
}

export function GetWorldGamePackageResponseDataStatsSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageResponseDataStatsSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'sold': json['sold'],
  };
}

export function GetWorldGamePackageResponseDataStatsSalesToJSON(value?: GetWorldGamePackageResponseDataStatsSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'sold': value.sold,
  };
}

