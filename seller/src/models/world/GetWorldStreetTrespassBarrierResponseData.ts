export interface GetWorldStreetTrespassBarrierResponseData {
	plotIndexes: Array<number>;
}
export function GetWorldStreetTrespassBarrierResponseDataFromJSON(json: any): GetWorldStreetTrespassBarrierResponseData {
	return GetWorldStreetTrespassBarrierResponseDataFromJSONTyped(json, false);
}
export function GetWorldStreetTrespassBarrierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetTrespassBarrierResponseData {
	if (json == null) return json;
	return {
		'plotIndexes': json['plotIndexes'],
	};
}
export function GetWorldStreetTrespassBarrierResponseDataToJSON(value?: GetWorldStreetTrespassBarrierResponseData | null): any {
	if (value == null) return value;
	return {
		'plotIndexes': value.plotIndexes,
	};
}
