import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketItemLocationResponseLocationsByStatus,
  GetVaultMarketItemLocationResponseLocationsByStatusFromJSON,
  GetVaultMarketItemLocationResponseLocationsByStatusFromJSONTyped,
  GetVaultMarketItemLocationResponseLocationsByStatusToJSON,
} from './GetVaultMarketItemLocationResponseLocationsByStatus.ts';

export interface GetVaultMarketItemLocationResponseLocations {
  location: string;
  units: number;
  byStatus: GetVaultMarketItemLocationResponseLocationsByStatus;
}

export function GetVaultMarketItemLocationResponseLocationsFromJSON(json: any): GetVaultMarketItemLocationResponseLocations {
  return GetVaultMarketItemLocationResponseLocationsFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseLocationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseLocations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'location': json['location'],
    'units': json['units'],
    'byStatus': GetVaultMarketItemLocationResponseLocationsByStatusFromJSON(json['byStatus']),
  };
}

export function GetVaultMarketItemLocationResponseLocationsToJSON(value?: GetVaultMarketItemLocationResponseLocations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'location': value.location,
    'units': value.units,
    'byStatus': GetVaultMarketItemLocationResponseLocationsByStatusToJSON(value.byStatus),
  };
}

