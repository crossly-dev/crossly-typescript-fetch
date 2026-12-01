export interface GetVaultMarketTodResponseVaultSharesLines {
	seriesId: string;
	code: string;
	title?: string | null;
	status: string;
	shares: number;
	totalShares: number;
	bps: number;
	pctText: string;
	costCents: number;
	priceCents: number;
	impliedValueCents: number;
	quality: string;
}
export function GetVaultMarketTodResponseVaultSharesLinesFromJSON(json: any): GetVaultMarketTodResponseVaultSharesLines {
	return GetVaultMarketTodResponseVaultSharesLinesFromJSONTyped(json, false);
}
export function GetVaultMarketTodResponseVaultSharesLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseVaultSharesLines {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'code': json['code'],
		'title': json['title'] ?? undefined,
		'status': json['status'],
		'shares': json['shares'],
		'totalShares': json['totalShares'],
		'bps': json['bps'],
		'pctText': json['pctText'],
		'costCents': json['costCents'],
		'priceCents': json['priceCents'],
		'impliedValueCents': json['impliedValueCents'],
		'quality': json['quality'],
	};
}
export function GetVaultMarketTodResponseVaultSharesLinesToJSON(value?: GetVaultMarketTodResponseVaultSharesLines | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'code': value.code,
		'title': value.title,
		'status': value.status,
		'shares': value.shares,
		'totalShares': value.totalShares,
		'bps': value.bps,
		'pctText': value.pctText,
		'costCents': value.costCents,
		'priceCents': value.priceCents,
		'impliedValueCents': value.impliedValueCents,
		'quality': value.quality,
	};
}
