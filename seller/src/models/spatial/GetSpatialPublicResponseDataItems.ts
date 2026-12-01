import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataItems {
  id: string;
  title: string;
  imageUrl?: string | null;
  marketTagged: boolean;
}

export function GetSpatialPublicResponseDataItemsFromJSON(json: any): GetSpatialPublicResponseDataItems {
  return GetSpatialPublicResponseDataItemsFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'marketTagged': json['marketTagged'],
  };
}

export function GetSpatialPublicResponseDataItemsToJSON(value?: GetSpatialPublicResponseDataItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'marketTagged': value.marketTagged,
  };
}

