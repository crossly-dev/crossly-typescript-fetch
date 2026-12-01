export interface UpdateAdOffsiteResponseData {
	enabled: boolean;
	maxOffsiteShareBps: number;
	minReturnBps: number;
	returnWindowDays: number;
}
export function UpdateAdOffsiteResponseDataFromJSON(json: any): UpdateAdOffsiteResponseData {
	return UpdateAdOffsiteResponseDataFromJSONTyped(json, false);
}
export function UpdateAdOffsiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAdOffsiteResponseData {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'maxOffsiteShareBps': json['maxOffsiteShareBps'],
		'minReturnBps': json['minReturnBps'],
		'returnWindowDays': json['returnWindowDays'],
	};
}
export function UpdateAdOffsiteResponseDataToJSON(value?: UpdateAdOffsiteResponseData | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'maxOffsiteShareBps': value.maxOffsiteShareBps,
		'minReturnBps': value.minReturnBps,
		'returnWindowDays': value.returnWindowDays,
	};
}
