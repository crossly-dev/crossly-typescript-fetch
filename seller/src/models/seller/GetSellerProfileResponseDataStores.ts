import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataStores {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
  path: string;
  logoUrl?: string | null;
  bannerUrl?: string | null;
}

export function GetSellerProfileResponseDataStoresFromJSON(json: any): GetSellerProfileResponseDataStores {
  return GetSellerProfileResponseDataStoresFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'slug': json['slug'],
    'isDefault': json['isDefault'],
    'path': json['path'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
  };
}

export function GetSellerProfileResponseDataStoresToJSON(value?: GetSellerProfileResponseDataStores | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'slug': value.slug,
    'isDefault': value.isDefault,
    'path': value.path,
    'logoUrl': value.logoUrl,
    'bannerUrl': value.bannerUrl,
  };
}

