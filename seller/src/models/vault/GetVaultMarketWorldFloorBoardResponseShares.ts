export interface GetVaultMarketWorldFloorBoardResponseShares {
	seriesId: string;
	code: string;
	name: string;
	lastPriceCents?: number | null;
	changeBps?: number | null;
	impliedItemValueCents?: number | null;
	sharesToday: number;
	href: string;
}
export function GetVaultMarketWorldFloorBoardResponseSharesFromJSON(json: any): GetVaultMarketWorldFloorBoardResponseShares {
	return GetVaultMarketWorldFloorBoardResponseSharesFromJSONTyped(json, false);
}
export function GetVaultMarketWorldFloorBoardResponseSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorBoardResponseShares {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'code': json['code'],
		'name': json['name'],
		'lastPriceCents': json['lastPriceCents'] ?? undefined,
		'changeBps': json['changeBps'] ?? undefined,
		'impliedItemValueCents': json['impliedItemValueCents'] ?? undefined,
		'sharesToday': json['sharesToday'],
		'href': json['href'],
	};
}
export function GetVaultMarketWorldFloorBoardResponseSharesToJSON(value?: GetVaultMarketWorldFloorBoardResponseShares | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'code': value.code,
		'name': value.name,
		'lastPriceCents': value.lastPriceCents,
		'changeBps': value.changeBps,
		'impliedItemValueCents': value.impliedItemValueCents,
		'sharesToday': value.sharesToday,
		'href': value.href,
	};
}
