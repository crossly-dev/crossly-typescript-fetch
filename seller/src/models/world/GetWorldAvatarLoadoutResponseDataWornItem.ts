import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarLoadoutResponseDataWornItem {
  title: string;
  imageUrl?: string | null;
  marketSkuId?: string | null;
  marketVariantId?: string | null;
  identifiers: Array<{ [key: string]: any; }>;
}

export function GetWorldAvatarLoadoutResponseDataWornItemFromJSON(json: any): GetWorldAvatarLoadoutResponseDataWornItem {
  return GetWorldAvatarLoadoutResponseDataWornItemFromJSONTyped(json, false);
}

export function GetWorldAvatarLoadoutResponseDataWornItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataWornItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'marketSkuId': !exists(json, 'marketSkuId') ? undefined : json['marketSkuId'],
    'marketVariantId': !exists(json, 'marketVariantId') ? undefined : json['marketVariantId'],
    'identifiers': json['identifiers'],
  };
}

export function GetWorldAvatarLoadoutResponseDataWornItemToJSON(value?: GetWorldAvatarLoadoutResponseDataWornItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'imageUrl': value.imageUrl,
    'marketSkuId': value.marketSkuId,
    'marketVariantId': value.marketVariantId,
    'identifiers': value.identifiers,
  };
}

