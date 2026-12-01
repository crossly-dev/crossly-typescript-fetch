import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticItemResponseItems {
  saleId: string;
  inventoryItemId?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  imageUrl?: string | null;
  platform: string;
  platformOrderId?: string | null;
  itemTitle?: string | null;
  itemBrand?: string | null;
  itemSku?: string | null;
  detailsPending: boolean;
  salePrice?: number | null;
  platformFee?: number | null;
  shippingCost?: number | null;
  costOfGoods?: number | null;
  netProfit?: number | null;
  marginPct?: number | null;
  daysToSell?: number | null;
  detectedAt: Date;
}

export function GetAnalyticItemResponseItemsFromJSON(json: any): GetAnalyticItemResponseItems {
  return GetAnalyticItemResponseItemsFromJSONTyped(json, false);
}

export function GetAnalyticItemResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticItemResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'itemBrand': !exists(json, 'itemBrand') ? undefined : json['itemBrand'],
    'itemSku': !exists(json, 'itemSku') ? undefined : json['itemSku'],
    'detailsPending': json['detailsPending'],
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'platformFee': !exists(json, 'platformFee') ? undefined : json['platformFee'],
    'shippingCost': !exists(json, 'shippingCost') ? undefined : json['shippingCost'],
    'costOfGoods': !exists(json, 'costOfGoods') ? undefined : json['costOfGoods'],
    'netProfit': !exists(json, 'netProfit') ? undefined : json['netProfit'],
    'marginPct': !exists(json, 'marginPct') ? undefined : json['marginPct'],
    'daysToSell': !exists(json, 'daysToSell') ? undefined : json['daysToSell'],
    'detectedAt': (new Date(json['detectedAt'])),
  };
}

export function GetAnalyticItemResponseItemsToJSON(value?: GetAnalyticItemResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleId': value.saleId,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'imageUrl': value.imageUrl,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'itemTitle': value.itemTitle,
    'itemBrand': value.itemBrand,
    'itemSku': value.itemSku,
    'detailsPending': value.detailsPending,
    'salePrice': value.salePrice,
    'platformFee': value.platformFee,
    'shippingCost': value.shippingCost,
    'costOfGoods': value.costOfGoods,
    'netProfit': value.netProfit,
    'marginPct': value.marginPct,
    'daysToSell': value.daysToSell,
    'detectedAt': (value.detectedAt.toISOString()),
  };
}

