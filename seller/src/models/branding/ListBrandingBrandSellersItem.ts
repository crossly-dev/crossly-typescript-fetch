import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingBrandSellersItem {
  storeName?: string | null;
  storeSlug?: string | null;
  id: string;
  createdAt: Date;
  status: string;
  storefrontId?: string | null;
  note?: string | null;
  sellerUserId: string;
  partnerId: string;
  decidedAt?: Date | null;
}

export function ListBrandingBrandSellersItemFromJSON(json: any): ListBrandingBrandSellersItem {
  return ListBrandingBrandSellersItemFromJSONTyped(json, false);
}

export function ListBrandingBrandSellersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingBrandSellersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storeName': !exists(json, 'storeName') ? undefined : json['storeName'],
    'storeSlug': !exists(json, 'storeSlug') ? undefined : json['storeSlug'],
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'sellerUserId': json['sellerUserId'],
    'partnerId': json['partnerId'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
  };
}

export function ListBrandingBrandSellersItemToJSON(value?: ListBrandingBrandSellersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storeName': value.storeName,
    'storeSlug': value.storeSlug,
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'storefrontId': value.storefrontId,
    'note': value.note,
    'sellerUserId': value.sellerUserId,
    'partnerId': value.partnerId,
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
  };
}

