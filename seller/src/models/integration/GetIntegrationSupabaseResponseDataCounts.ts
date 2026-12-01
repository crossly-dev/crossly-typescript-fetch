import { exists, mapValues } from '../../runtime.ts';
/**
 * Rows in each table of the project after the last sync.
 */
export interface GetIntegrationSupabaseResponseDataCounts {
  sales?: number | null;
  listings?: number | null;
  orders?: number | null;
  inventoryItems?: number | null;
  platformListings?: number | null;
}

export function GetIntegrationSupabaseResponseDataCountsFromJSON(json: any): GetIntegrationSupabaseResponseDataCounts {
  return GetIntegrationSupabaseResponseDataCountsFromJSONTyped(json, false);
}

export function GetIntegrationSupabaseResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponseDataCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
    'listings': !exists(json, 'listings') ? undefined : json['listings'],
    'orders': !exists(json, 'orders') ? undefined : json['orders'],
    'inventoryItems': !exists(json, 'inventory_items') ? undefined : json['inventory_items'],
    'platformListings': !exists(json, 'platform_listings') ? undefined : json['platform_listings'],
  };
}

export function GetIntegrationSupabaseResponseDataCountsToJSON(value?: GetIntegrationSupabaseResponseDataCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'listings': value.listings,
    'orders': value.orders,
    'inventory_items': value.inventoryItems,
    'platform_listings': value.platformListings,
  };
}

