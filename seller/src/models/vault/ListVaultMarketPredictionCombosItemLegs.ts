export interface ListVaultMarketPredictionCombosItemLegs {
	marketId: string;
	side: ListVaultMarketPredictionCombosItemLegsSideEnum;
	ticker?: string | null;
	title?: string | null;
	probBps?: number | null;
	outcome?: ListVaultMarketPredictionCombosItemLegsOutcomeEnum;
}
export enum ListVaultMarketPredictionCombosItemLegsSideEnum {
	No = 'no',
	Yes = 'yes'
}/**
*/
export enum ListVaultMarketPredictionCombosItemLegsOutcomeEnum {
	Void = 'void',
	No = 'no',
	Yes = 'yes'
}
export function ListVaultMarketPredictionCombosItemLegsFromJSON(json: any): ListVaultMarketPredictionCombosItemLegs {
	return ListVaultMarketPredictionCombosItemLegsFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionCombosItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionCombosItemLegs {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'side': json['side'],
		'ticker': json['ticker'] ?? undefined,
		'title': json['title'] ?? undefined,
		'probBps': json['probBps'] ?? undefined,
		'outcome': json['outcome'] ?? undefined,
	};
}
export function ListVaultMarketPredictionCombosItemLegsToJSON(value?: ListVaultMarketPredictionCombosItemLegs | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'side': value.side,
		'ticker': value.ticker,
		'title': value.title,
		'probBps': value.probBps,
		'outcome': value.outcome,
	};
}
