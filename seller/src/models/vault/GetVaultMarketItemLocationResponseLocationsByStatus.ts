import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketItemLocationResponseLocationsByStatus {
  listed?: number | null;
  received?: number | null;
  graded?: number | null;
  authenticated?: number | null;
  inTransit?: number | null;
  shippingOut?: number | null;
}

export function GetVaultMarketItemLocationResponseLocationsByStatusFromJSON(json: any): GetVaultMarketItemLocationResponseLocationsByStatus {
  return GetVaultMarketItemLocationResponseLocationsByStatusFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseLocationsByStatusFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseLocationsByStatus {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listed': !exists(json, 'listed') ? undefined : json['listed'],
    'received': !exists(json, 'received') ? undefined : json['received'],
    'graded': !exists(json, 'graded') ? undefined : json['graded'],
    'authenticated': !exists(json, 'authenticated') ? undefined : json['authenticated'],
    'inTransit': !exists(json, 'in_transit') ? undefined : json['in_transit'],
    'shippingOut': !exists(json, 'shipping_out') ? undefined : json['shipping_out'],
  };
}

export function GetVaultMarketItemLocationResponseLocationsByStatusToJSON(value?: GetVaultMarketItemLocationResponseLocationsByStatus | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listed': value.listed,
    'received': value.received,
    'graded': value.graded,
    'authenticated': value.authenticated,
    'in_transit': value.inTransit,
    'shipping_out': value.shippingOut,
  };
}

