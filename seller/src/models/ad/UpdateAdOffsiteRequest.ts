export interface UpdateAdOffsiteRequest {
	enabled: boolean;
	maxOffsiteShareBps?: number;
	minReturnBps?: number;
	returnWindowDays?: number;
	allowedNetworks?: Array<string>;
}
export function UpdateAdOffsiteRequestFromJSON(json: any): UpdateAdOffsiteRequest {
	return UpdateAdOffsiteRequestFromJSONTyped(json, false);
}
export function UpdateAdOffsiteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAdOffsiteRequest {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'maxOffsiteShareBps': json['maxOffsiteShareBps'] ?? undefined,
		'minReturnBps': json['minReturnBps'] ?? undefined,
		'returnWindowDays': json['returnWindowDays'] ?? undefined,
		'allowedNetworks': json['allowedNetworks'] ?? undefined,
	};
}
export function UpdateAdOffsiteRequestToJSON(value?: UpdateAdOffsiteRequest | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'maxOffsiteShareBps': value.maxOffsiteShareBps,
		'minReturnBps': value.minReturnBps,
		'returnWindowDays': value.returnWindowDays,
		'allowedNetworks': value.allowedNetworks,
	};
}
