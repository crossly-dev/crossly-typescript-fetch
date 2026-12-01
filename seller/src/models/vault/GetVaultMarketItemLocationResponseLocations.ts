import { GetVaultMarketItemLocationResponseLocationsByStatus, GetVaultMarketItemLocationResponseLocationsByStatusFromJSON, GetVaultMarketItemLocationResponseLocationsByStatusToJSON } from './GetVaultMarketItemLocationResponseLocationsByStatus.ts';
export interface GetVaultMarketItemLocationResponseLocations {
	location: string;
	units: number;
	byStatus: GetVaultMarketItemLocationResponseLocationsByStatus;
}
export function GetVaultMarketItemLocationResponseLocationsFromJSON(json: any): GetVaultMarketItemLocationResponseLocations {
	return GetVaultMarketItemLocationResponseLocationsFromJSONTyped(json, false);
}
export function GetVaultMarketItemLocationResponseLocationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseLocations {
	if (json == null) return json;
	return {
		'location': json['location'],
		'units': json['units'],
		'byStatus': GetVaultMarketItemLocationResponseLocationsByStatusFromJSON(json['byStatus']),
	};
}
export function GetVaultMarketItemLocationResponseLocationsToJSON(value?: GetVaultMarketItemLocationResponseLocations | null): any {
	if (value == null) return value;
	return {
		'location': value.location,
		'units': value.units,
		'byStatus': GetVaultMarketItemLocationResponseLocationsByStatusToJSON(value.byStatus),
	};
}
