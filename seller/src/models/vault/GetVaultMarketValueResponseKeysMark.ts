export interface GetVaultMarketValueResponseKeysMark {
	cents?: number | null;
	quality: GetVaultMarketValueResponseKeysMarkQualityEnum;
	confidenceBps?: number | null;
	asOf?: string | null;
}
export enum GetVaultMarketValueResponseKeysMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketValueResponseKeysMarkFromJSON(json: any): GetVaultMarketValueResponseKeysMark {
	return GetVaultMarketValueResponseKeysMarkFromJSONTyped(json, false);
}
export function GetVaultMarketValueResponseKeysMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseKeysMark {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'asOf': json['asOf'] ?? undefined,
	};
}
export function GetVaultMarketValueResponseKeysMarkToJSON(value?: GetVaultMarketValueResponseKeysMark | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'quality': value.quality,
		'confidenceBps': value.confidenceBps,
		'asOf': value.asOf,
	};
}
