export interface GetVaultMarketMarketResponseMark {
	bookKey: string;
	markCents?: number | null;
	source: GetVaultMarketMarketResponseMarkSourceEnum;
	change24hBps?: number | null;
	change7dBps?: number | null;
	at: string;
	quality: GetVaultMarketMarketResponseMarkQualityEnum;
	confidenceBps?: number | null;
	usableForRisk: boolean;
	seasoned: boolean;
}
export enum GetVaultMarketMarketResponseMarkSourceEnum {
	None = 'none',
	Ask = 'ask',
	Mid = 'mid',
	Last = 'last',
	Bid = 'bid',
	Twap = 'twap',
	Implied = 'implied'
}/**
*/
export enum GetVaultMarketMarketResponseMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketMarketResponseMarkFromJSON(json: any): GetVaultMarketMarketResponseMark {
	return GetVaultMarketMarketResponseMarkFromJSONTyped(json, false);
}
export function GetVaultMarketMarketResponseMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseMark {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'source': json['source'],
		'change24hBps': json['change24hBps'] ?? undefined,
		'change7dBps': json['change7dBps'] ?? undefined,
		'at': json['at'],
		'quality': json['quality'],
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'usableForRisk': json['usableForRisk'],
		'seasoned': json['seasoned'],
	};
}
export function GetVaultMarketMarketResponseMarkToJSON(value?: GetVaultMarketMarketResponseMark | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'source': value.source,
		'change24hBps': value.change24hBps,
		'change7dBps': value.change7dBps,
		'at': value.at,
		'quality': value.quality,
		'confidenceBps': value.confidenceBps,
		'usableForRisk': value.usableForRisk,
		'seasoned': value.seasoned,
	};
}
