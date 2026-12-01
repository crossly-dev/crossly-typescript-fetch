export interface GetVaultMarketNavResponseHoldingsMark {
	cents?: number | null;
	quality: GetVaultMarketNavResponseHoldingsMarkQualityEnum;
	source: string;
	trades: number;
	day?: string | null;
	confidenceBps?: number | null;
}
export enum GetVaultMarketNavResponseHoldingsMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketNavResponseHoldingsMarkFromJSON(json: any): GetVaultMarketNavResponseHoldingsMark {
	return GetVaultMarketNavResponseHoldingsMarkFromJSONTyped(json, false);
}
export function GetVaultMarketNavResponseHoldingsMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldingsMark {
	if (json == null) return json;
	return {
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
		'source': json['source'],
		'trades': json['trades'],
		'day': json['day'] ?? undefined,
		'confidenceBps': json['confidenceBps'] ?? undefined,
	};
}
export function GetVaultMarketNavResponseHoldingsMarkToJSON(value?: GetVaultMarketNavResponseHoldingsMark | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'quality': value.quality,
		'source': value.source,
		'trades': value.trades,
		'day': value.day,
		'confidenceBps': value.confidenceBps,
	};
}
