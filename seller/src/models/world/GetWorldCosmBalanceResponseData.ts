export interface GetWorldCosmBalanceResponseData {
	available: boolean;
	reason?: string | null;
	subjectId?: string | null;
	baseUnits: string;
	decimals: number;
}
export function GetWorldCosmBalanceResponseDataFromJSON(json: any): GetWorldCosmBalanceResponseData {
	return GetWorldCosmBalanceResponseDataFromJSONTyped(json, false);
}
export function GetWorldCosmBalanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCosmBalanceResponseData {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'subjectId': json['subjectId'] ?? undefined,
		'baseUnits': json['baseUnits'],
		'decimals': json['decimals'],
	};
}
export function GetWorldCosmBalanceResponseDataToJSON(value?: GetWorldCosmBalanceResponseData | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'subjectId': value.subjectId,
		'baseUnits': value.baseUnits,
		'decimals': value.decimals,
	};
}
