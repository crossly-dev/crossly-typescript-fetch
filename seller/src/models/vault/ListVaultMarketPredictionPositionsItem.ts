export interface ListVaultMarketPredictionPositionsItem {
	id: string;
	marketId: string;
	ticker: string;
	title: string;
	expiryDay: string;
	marketStatus: string;
	venue: ListVaultMarketPredictionPositionsItemVenueEnum;
	playMoney: boolean;
	side?: string | null;
	contracts: number;
	costCents: number;
	realizedCents: number;
	feesCents: number;
	valueCents?: number | null;
	maxPayoutCents: number;
	status: string;
	payoutCents?: number | null;
	refundCents?: number | null;
	settledAt?: string | null;
	shareCardId?: string | null;
}
export enum ListVaultMarketPredictionPositionsItemVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function ListVaultMarketPredictionPositionsItemFromJSON(json: any): ListVaultMarketPredictionPositionsItem {
	return ListVaultMarketPredictionPositionsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionPositionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionPositionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'marketId': json['marketId'],
		'ticker': json['ticker'],
		'title': json['title'],
		'expiryDay': json['expiryDay'],
		'marketStatus': json['marketStatus'],
		'venue': json['venue'],
		'playMoney': json['playMoney'],
		'side': json['side'] ?? undefined,
		'contracts': json['contracts'],
		'costCents': json['costCents'],
		'realizedCents': json['realizedCents'],
		'feesCents': json['feesCents'],
		'valueCents': json['valueCents'] ?? undefined,
		'maxPayoutCents': json['maxPayoutCents'],
		'status': json['status'],
		'payoutCents': json['payoutCents'] ?? undefined,
		'refundCents': json['refundCents'] ?? undefined,
		'settledAt': json['settledAt'] ?? undefined,
		'shareCardId': json['shareCardId'] ?? undefined,
	};
}
export function ListVaultMarketPredictionPositionsItemToJSON(value?: ListVaultMarketPredictionPositionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'marketId': value.marketId,
		'ticker': value.ticker,
		'title': value.title,
		'expiryDay': value.expiryDay,
		'marketStatus': value.marketStatus,
		'venue': value.venue,
		'playMoney': value.playMoney,
		'side': value.side,
		'contracts': value.contracts,
		'costCents': value.costCents,
		'realizedCents': value.realizedCents,
		'feesCents': value.feesCents,
		'valueCents': value.valueCents,
		'maxPayoutCents': value.maxPayoutCents,
		'status': value.status,
		'payoutCents': value.payoutCents,
		'refundCents': value.refundCents,
		'settledAt': value.settledAt,
		'shareCardId': value.shareCardId,
	};
}
