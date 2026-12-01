import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmAuctionItem {
  askBaseUnits: string;
  feeBaseUnits: string;
  listingId: string;
  cosmeticId: string;
  sku: string;
  name: string;
  editionNumber?: number | null;
  expiresAt?: Date | null;
  createdAt: Date;
}

export function ListCosmAuctionItemFromJSON(json: any): ListCosmAuctionItem {
  return ListCosmAuctionItemFromJSONTyped(json, false);
}

export function ListCosmAuctionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmAuctionItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'askBaseUnits': json['askBaseUnits'],
    'feeBaseUnits': json['feeBaseUnits'],
    'listingId': json['listingId'],
    'cosmeticId': json['cosmeticId'],
    'sku': json['sku'],
    'name': json['name'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListCosmAuctionItemToJSON(value?: ListCosmAuctionItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'askBaseUnits': value.askBaseUnits,
    'feeBaseUnits': value.feeBaseUnits,
    'listingId': value.listingId,
    'cosmeticId': value.cosmeticId,
    'sku': value.sku,
    'name': value.name,
    'editionNumber': value.editionNumber,
    'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

