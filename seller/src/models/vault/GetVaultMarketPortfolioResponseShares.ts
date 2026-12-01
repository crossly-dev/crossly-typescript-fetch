export interface GetVaultMarketPortfolioResponseShares {
	lines: any | null;
	impliedValueCents: number;
	costCents: number;
	note: string;
}
export function GetVaultMarketPortfolioResponseSharesFromJSON(json: any): GetVaultMarketPortfolioResponseShares {
	return GetVaultMarketPortfolioResponseSharesFromJSONTyped(json, false);
}
export function GetVaultMarketPortfolioResponseSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponseShares {
	if (json == null) return json;
	return {
		'lines': json['lines'],
		'impliedValueCents': json['impliedValueCents'],
		'costCents': json['costCents'],
		'note': json['note'],
	};
}
export function GetVaultMarketPortfolioResponseSharesToJSON(value?: GetVaultMarketPortfolioResponseShares | null): any {
	if (value == null) return value;
	return {
		'lines': value.lines,
		'impliedValueCents': value.impliedValueCents,
		'costCents': value.costCents,
		'note': value.note,
	};
}
