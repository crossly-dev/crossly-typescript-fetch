import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingBrandSellerSearchItem {
  sellerUserId: string;
  storefrontId: string;
  storeName: string;
  slug: string;
}

export function ListBrandingBrandSellerSearchItemFromJSON(json: any): ListBrandingBrandSellerSearchItem {
  return ListBrandingBrandSellerSearchItemFromJSONTyped(json, false);
}

export function ListBrandingBrandSellerSearchItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingBrandSellerSearchItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'storefrontId': json['storefrontId'],
    'storeName': json['storeName'],
    'slug': json['slug'],
  };
}

export function ListBrandingBrandSellerSearchItemToJSON(value?: ListBrandingBrandSellerSearchItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'storefrontId': value.storefrontId,
    'storeName': value.storeName,
    'slug': value.slug,
  };
}

