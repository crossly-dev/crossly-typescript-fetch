export interface GetCosmHandleResponseData {
	handle: string;
	available: boolean;
	reason?: string | null;
	priceBaseUnits: string;
	decimals: number;
}
export function GetCosmHandleResponseDataFromJSON(json: any): GetCosmHandleResponseData {
	return GetCosmHandleResponseDataFromJSONTyped(json, false);
}
export function GetCosmHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmHandleResponseData {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'priceBaseUnits': json['priceBaseUnits'],
		'decimals': json['decimals'],
	};
}
export function GetCosmHandleResponseDataToJSON(value?: GetCosmHandleResponseData | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'available': value.available,
		'reason': value.reason,
		'priceBaseUnits': value.priceBaseUnits,
		'decimals': value.decimals,
	};
}
