export interface GetWorldStaffReputationResponseDataDimensions {
	paidOnTime?: number | null;
	accurate?: number | null;
	conduct?: number | null;
}
export function GetWorldStaffReputationResponseDataDimensionsFromJSON(json: any): GetWorldStaffReputationResponseDataDimensions {
	return GetWorldStaffReputationResponseDataDimensionsFromJSONTyped(json, false);
}
export function GetWorldStaffReputationResponseDataDimensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponseDataDimensions {
	if (json == null) return json;
	return {
		'paidOnTime': json['paidOnTime'] ?? undefined,
		'accurate': json['accurate'] ?? undefined,
		'conduct': json['conduct'] ?? undefined,
	};
}
export function GetWorldStaffReputationResponseDataDimensionsToJSON(value?: GetWorldStaffReputationResponseDataDimensions | null): any {
	if (value == null) return value;
	return {
		'paidOnTime': value.paidOnTime,
		'accurate': value.accurate,
		'conduct': value.conduct,
	};
}
