import { exists, mapValues } from '../../runtime.ts';
/**
 * Rows mirrored in each database after the last sync.
 */
export interface IntegrationNotionResponseDataCounts {
  sales?: number | null;
  listings?: number | null;
  inventory?: number | null;
}

export function IntegrationNotionResponseDataCountsFromJSON(json: any): IntegrationNotionResponseDataCounts {
  return IntegrationNotionResponseDataCountsFromJSONTyped(json, false);
}

export function IntegrationNotionResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': !exists(json, 'sales') ? undefined : json['sales'],
    'listings': !exists(json, 'listings') ? undefined : json['listings'],
    'inventory': !exists(json, 'inventory') ? undefined : json['inventory'],
  };
}

export function IntegrationNotionResponseDataCountsToJSON(value?: IntegrationNotionResponseDataCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'listings': value.listings,
    'inventory': value.inventory,
  };
}

