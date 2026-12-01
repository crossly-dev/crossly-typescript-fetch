export interface ListVaultMarketPredictionProposalListedItem {
	proposalId: string;
	marketId: string;
	ticker: string;
	title: string;
	volumeContracts: number;
	status: string;
	earnedCents: number;
}
export function ListVaultMarketPredictionProposalListedItemFromJSON(json: any): ListVaultMarketPredictionProposalListedItem {
	return ListVaultMarketPredictionProposalListedItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionProposalListedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionProposalListedItem {
	if (json == null) return json;
	return {
		'proposalId': json['proposalId'],
		'marketId': json['marketId'],
		'ticker': json['ticker'],
		'title': json['title'],
		'volumeContracts': json['volumeContracts'],
		'status': json['status'],
		'earnedCents': json['earnedCents'],
	};
}
export function ListVaultMarketPredictionProposalListedItemToJSON(value?: ListVaultMarketPredictionProposalListedItem | null): any {
	if (value == null) return value;
	return {
		'proposalId': value.proposalId,
		'marketId': value.marketId,
		'ticker': value.ticker,
		'title': value.title,
		'volumeContracts': value.volumeContracts,
		'status': value.status,
		'earnedCents': value.earnedCents,
	};
}
