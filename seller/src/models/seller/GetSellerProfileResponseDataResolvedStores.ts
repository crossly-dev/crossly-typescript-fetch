import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataResolvedStores {
  id: string;
  name: string;
  slug: string;
  isDefault?: boolean | null;
  path?: string | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
}

export function GetSellerProfileResponseDataResolvedStoresFromJSON(json: any): GetSellerProfileResponseDataResolvedStores {
  return GetSellerProfileResponseDataResolvedStoresFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'slug': json['slug'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
    'path': !exists(json, 'path') ? undefined : json['path'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
    'bannerUrl': !exists(json, 'bannerUrl') ? undefined : json['bannerUrl'],
  };
}

export function GetSellerProfileResponseDataResolvedStoresToJSON(value?: GetSellerProfileResponseDataResolvedStores | null): any {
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

