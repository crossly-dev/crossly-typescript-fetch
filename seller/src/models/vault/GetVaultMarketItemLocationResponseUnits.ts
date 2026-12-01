import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketItemLocationResponseUnits {
  id: string;
  location: string;
  status: GetVaultMarketItemLocationResponseUnitsStatusEnum;
}

export enum GetVaultMarketItemLocationResponseUnitsStatusEnum {
  Listed = 'listed',
  Received = 'received',
  Graded = 'graded',
  Authenticated = 'authenticated',
  InTransit = 'in_transit',
  ShippingOut = 'shipping_out'
}

export function GetVaultMarketItemLocationResponseUnitsFromJSON(json: any): GetVaultMarketItemLocationResponseUnits {
  return GetVaultMarketItemLocationResponseUnitsFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'location': json['location'],
    'status': json['status'],
  };
}

export function GetVaultMarketItemLocationResponseUnitsToJSON(value?: GetVaultMarketItemLocationResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'location': value.location,
    'status': value.status,
  };
}

