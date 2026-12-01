export interface ListVaultMarketPredictionComboRfqsItemLegs {
	marketId: string;
	side: ListVaultMarketPredictionComboRfqsItemLegsSideEnum;
	ticker?: string | null;
	title?: string | null;
	probBps?: number | null;
}
export enum ListVaultMarketPredictionComboRfqsItemLegsSideEnum {
	No = 'no',
	Yes = 'yes'
}
export function ListVaultMarketPredictionComboRfqsItemLegsFromJSON(json: any): ListVaultMarketPredictionComboRfqsItemLegs {
	return ListVaultMarketPredictionComboRfqsItemLegsFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionComboRfqsItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionComboRfqsItemLegs {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'side': json['side'],
		'ticker': json['ticker'] ?? undefined,
		'title': json['title'] ?? undefined,
		'probBps': json['probBps'] ?? undefined,
	};
}
export function ListVaultMarketPredictionComboRfqsItemLegsToJSON(value?: ListVaultMarketPredictionComboRfqsItemLegs | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'side': value.side,
		'ticker': value.ticker,
		'title': value.title,
		'probBps': value.probBps,
	};
}
