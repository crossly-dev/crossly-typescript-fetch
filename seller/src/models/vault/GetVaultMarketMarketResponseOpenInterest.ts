export interface GetVaultMarketMarketResponseOpenInterest {
	shorts: number;
	longs: number;
}
export function GetVaultMarketMarketResponseOpenInterestFromJSON(json: any): GetVaultMarketMarketResponseOpenInterest {
	return GetVaultMarketMarketResponseOpenInterestFromJSONTyped(json, false);
}
export function GetVaultMarketMarketResponseOpenInterestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseOpenInterest {
	if (json == null) return json;
	return {
		'shorts': json['shorts'],
		'longs': json['longs'],
	};
}
export function GetVaultMarketMarketResponseOpenInterestToJSON(value?: GetVaultMarketMarketResponseOpenInterest | null): any {
	if (value == null) return value;
	return {
		'shorts': value.shorts,
		'longs': value.longs,
	};
}
