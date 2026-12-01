export interface GetVaultMarketPredictionEventResponseConversions {
	split: string;
	merge: string;
	convert: string;
}
export function GetVaultMarketPredictionEventResponseConversionsFromJSON(json: any): GetVaultMarketPredictionEventResponseConversions {
	return GetVaultMarketPredictionEventResponseConversionsFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionEventResponseConversionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionEventResponseConversions {
	if (json == null) return json;
	return {
		'split': json['split'],
		'merge': json['merge'],
		'convert': json['convert'],
	};
}
export function GetVaultMarketPredictionEventResponseConversionsToJSON(value?: GetVaultMarketPredictionEventResponseConversions | null): any {
	if (value == null) return value;
	return {
		'split': value.split,
		'merge': value.merge,
		'convert': value.convert,
	};
}
