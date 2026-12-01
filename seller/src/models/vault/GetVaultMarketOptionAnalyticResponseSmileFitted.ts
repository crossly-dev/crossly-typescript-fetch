export interface GetVaultMarketOptionAnalyticResponseSmileFitted {
	strikeCents: number;
	iv?: number | null;
}
export function GetVaultMarketOptionAnalyticResponseSmileFittedFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSmileFitted {
	return GetVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSmileFitted {
	if (json == null) return json;
	return {
		'strikeCents': json['strikeCents'],
		'iv': json['iv'] ?? undefined,
	};
}
export function GetVaultMarketOptionAnalyticResponseSmileFittedToJSON(value?: GetVaultMarketOptionAnalyticResponseSmileFitted | null): any {
	if (value == null) return value;
	return {
		'strikeCents': value.strikeCents,
		'iv': value.iv,
	};
}
