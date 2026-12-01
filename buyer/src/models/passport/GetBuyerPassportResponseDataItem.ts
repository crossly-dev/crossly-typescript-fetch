import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataItem {
  title?: string | null;
  brand?: string | null;
  imageUrl?: string | null;
  photos: Array<string>;
  condition?: string | null;
}

export function GetBuyerPassportResponseDataItemFromJSON(json: any): GetBuyerPassportResponseDataItem {
  return GetBuyerPassportResponseDataItemFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'photos': json['photos'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
  };
}

export function GetBuyerPassportResponseDataItemToJSON(value?: GetBuyerPassportResponseDataItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'brand': value.brand,
    'imageUrl': value.imageUrl,
    'photos': value.photos,
    'condition': value.condition,
  };
}

