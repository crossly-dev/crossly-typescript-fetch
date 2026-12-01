export interface GetVaultMarketLearnResponsePins {
	first: string;
	all: string;
}
export function GetVaultMarketLearnResponsePinsFromJSON(json: any): GetVaultMarketLearnResponsePins {
	return GetVaultMarketLearnResponsePinsFromJSONTyped(json, false);
}
export function GetVaultMarketLearnResponsePinsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnResponsePins {
	if (json == null) return json;
	return {
		'first': json['first'],
		'all': json['all'],
	};
}
export function GetVaultMarketLearnResponsePinsToJSON(value?: GetVaultMarketLearnResponsePins | null): any {
	if (value == null) return value;
	return {
		'first': value.first,
		'all': value.all,
	};
}
