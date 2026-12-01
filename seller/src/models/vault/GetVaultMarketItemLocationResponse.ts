import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketItemLocationResponseEligibility,
  GetVaultMarketItemLocationResponseEligibilityFromJSON,
  GetVaultMarketItemLocationResponseEligibilityFromJSONTyped,
  GetVaultMarketItemLocationResponseEligibilityToJSON,
} from './GetVaultMarketItemLocationResponseEligibility.ts';
import {
  GetVaultMarketItemLocationResponseLocations,
  GetVaultMarketItemLocationResponseLocationsFromJSON,
  GetVaultMarketItemLocationResponseLocationsFromJSONTyped,
  GetVaultMarketItemLocationResponseLocationsToJSON,
} from './GetVaultMarketItemLocationResponseLocations.ts';
import {
  GetVaultMarketItemLocationResponseSellFrom,
  GetVaultMarketItemLocationResponseSellFromFromJSON,
  GetVaultMarketItemLocationResponseSellFromFromJSONTyped,
  GetVaultMarketItemLocationResponseSellFromToJSON,
} from './GetVaultMarketItemLocationResponseSellFrom.ts';
import {
  GetVaultMarketItemLocationResponseUnits,
  GetVaultMarketItemLocationResponseUnitsFromJSON,
  GetVaultMarketItemLocationResponseUnitsFromJSONTyped,
  GetVaultMarketItemLocationResponseUnitsToJSON,
} from './GetVaultMarketItemLocationResponseUnits.ts';

export interface GetVaultMarketItemLocationResponse {
  units: Array<GetVaultMarketItemLocationResponseUnits>;
  sellFrom: GetVaultMarketItemLocationResponseSellFrom;
  eligibility: GetVaultMarketItemLocationResponseEligibility;
  warehouseUnits: number;
  vaultUnits: number;
  inTransitUnits: number;
  shippingOutUnits: number;
  locations: Array<GetVaultMarketItemLocationResponseLocations>;
  inventoryItemId: string;
}

export function GetVaultMarketItemLocationResponseFromJSON(json: any): GetVaultMarketItemLocationResponse {
  return GetVaultMarketItemLocationResponseFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': ((json['units'] as Array<any>).map(GetVaultMarketItemLocationResponseUnitsFromJSON)),
    'sellFrom': GetVaultMarketItemLocationResponseSellFromFromJSON(json['sellFrom']),
    'eligibility': GetVaultMarketItemLocationResponseEligibilityFromJSON(json['eligibility']),
    'warehouseUnits': json['warehouseUnits'],
    'vaultUnits': json['vaultUnits'],
    'inTransitUnits': json['inTransitUnits'],
    'shippingOutUnits': json['shippingOutUnits'],
    'locations': ((json['locations'] as Array<any>).map(GetVaultMarketItemLocationResponseLocationsFromJSON)),
    'inventoryItemId': json['inventoryItemId'],
  };
}

export function GetVaultMarketItemLocationResponseToJSON(value?: GetVaultMarketItemLocationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': ((value.units as Array<any>).map(GetVaultMarketItemLocationResponseUnitsToJSON)),
    'sellFrom': GetVaultMarketItemLocationResponseSellFromToJSON(value.sellFrom),
    'eligibility': GetVaultMarketItemLocationResponseEligibilityToJSON(value.eligibility),
    'warehouseUnits': value.warehouseUnits,
    'vaultUnits': value.vaultUnits,
    'inTransitUnits': value.inTransitUnits,
    'shippingOutUnits': value.shippingOutUnits,
    'locations': ((value.locations as Array<any>).map(GetVaultMarketItemLocationResponseLocationsToJSON)),
    'inventoryItemId': value.inventoryItemId,
  };
}

