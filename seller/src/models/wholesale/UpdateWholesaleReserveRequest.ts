export interface UpdateWholesaleReserveRequest {
	units: number;
}
export function UpdateWholesaleReserveRequestFromJSON(json: any): UpdateWholesaleReserveRequest {
	return UpdateWholesaleReserveRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleReserveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleReserveRequest {
	if (json == null) return json;
	return {
		'units': json['units'],
	};
}
export function UpdateWholesaleReserveRequestToJSON(value?: UpdateWholesaleReserveRequest | null): any {
	if (value == null) return value;
	return {
		'units': value.units,
	};
}
