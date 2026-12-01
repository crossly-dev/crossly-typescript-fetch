import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderResponseLineItems {
  lineKey?: string | null;
  listingId: string;
  inventoryItemId?: string | null;
  /**
   * The MARKETPLACE's listing id (eBay item id, Poshmark listing id, ...), not Crossly's.
   */
  platformListingId: string;
  /**
   * The variant SKU the marketplace reported, else the listing's SKU.
   */
  sku?: string | null;
  variantId?: string | null;
  quantity: number;
  /**
   * DOLLARS per unit (salePrice / quantity, rounded to the cent).
   */
  unitPrice: number;
  /**
   * DOLLARS for the line: the sale price.
   */
  total: number;
}

export function GetOrderResponseLineItemsFromJSON(json: any): GetOrderResponseLineItems {
  return GetOrderResponseLineItemsFromJSONTyped(json, false);
}

export function GetOrderResponseLineItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponseLineItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lineKey': !exists(json, 'lineKey') ? undefined : json['lineKey'],
    'listingId': json['listingId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'platformListingId': json['platformListingId'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'variantId': !exists(json, 'variantId') ? undefined : json['variantId'],
    'quantity': json['quantity'],
    'unitPrice': json['unitPrice'],
    'total': json['total'],
  };
}

export function GetOrderResponseLineItemsToJSON(value?: GetOrderResponseLineItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lineKey': value.lineKey,
    'listingId': value.listingId,
    'inventoryItemId': value.inventoryItemId,
    'platformListingId': value.platformListingId,
    'sku': value.sku,
    'variantId': value.variantId,
    'quantity': value.quantity,
    'unitPrice': value.unitPrice,
    'total': value.total,
  };
}

