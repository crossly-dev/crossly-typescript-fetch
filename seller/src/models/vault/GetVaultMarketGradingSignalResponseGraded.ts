export interface GetVaultMarketGradingSignalResponseGraded {
	bookKey: string;
}
export function GetVaultMarketGradingSignalResponseGradedFromJSON(json: any): GetVaultMarketGradingSignalResponseGraded {
	return GetVaultMarketGradingSignalResponseGradedFromJSONTyped(json, false);
}
export function GetVaultMarketGradingSignalResponseGradedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseGraded {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
	};
}
export function GetVaultMarketGradingSignalResponseGradedToJSON(value?: GetVaultMarketGradingSignalResponseGraded | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
	};
}
