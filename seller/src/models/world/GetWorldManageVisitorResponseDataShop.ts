import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageVisitorResponseDataShop {
  sceneId: string;
  name: string;
  visibility: string;
  publicSlug?: string | null;
}

export function GetWorldManageVisitorResponseDataShopFromJSON(json: any): GetWorldManageVisitorResponseDataShop {
  return GetWorldManageVisitorResponseDataShopFromJSONTyped(json, false);
}

export function GetWorldManageVisitorResponseDataShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataShop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'name': json['name'],
    'visibility': json['visibility'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
  };
}

export function GetWorldManageVisitorResponseDataShopToJSON(value?: GetWorldManageVisitorResponseDataShop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'name': value.name,
    'visibility': value.visibility,
    'publicSlug': value.publicSlug,
  };
}

