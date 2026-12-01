export interface GetVaultMarketTcaResponseOptionsFills {
	fillId: string;
	symbol: string;
	side: GetVaultMarketTcaResponseOptionsFillsSideEnum;
	priceCents: number;
	qtyMilli: number;
	at: string;
	dailyPriceCents?: number | null;
	slippageVsDailyBps?: number | null;
}
export enum GetVaultMarketTcaResponseOptionsFillsSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function GetVaultMarketTcaResponseOptionsFillsFromJSON(json: any): GetVaultMarketTcaResponseOptionsFills {
	return GetVaultMarketTcaResponseOptionsFillsFromJSONTyped(json, false);
}
export function GetVaultMarketTcaResponseOptionsFillsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponseOptionsFills {
	if (json == null) return json;
	return {
		'fillId': json['fillId'],
		'symbol': json['symbol'],
		'side': json['side'],
		'priceCents': json['priceCents'],
		'qtyMilli': json['qtyMilli'],
		'at': json['at'],
		'dailyPriceCents': json['dailyPriceCents'] ?? undefined,
		'slippageVsDailyBps': json['slippageVsDailyBps'] ?? undefined,
	};
}
export function GetVaultMarketTcaResponseOptionsFillsToJSON(value?: GetVaultMarketTcaResponseOptionsFills | null): any {
	if (value == null) return value;
	return {
		'fillId': value.fillId,
		'symbol': value.symbol,
		'side': value.side,
		'priceCents': value.priceCents,
		'qtyMilli': value.qtyMilli,
		'at': value.at,
		'dailyPriceCents': value.dailyPriceCents,
		'slippageVsDailyBps': value.slippageVsDailyBps,
	};
}
