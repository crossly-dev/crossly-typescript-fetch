import { ListVaultMarketPredictionComboRfqsItemLegs, ListVaultMarketPredictionComboRfqsItemLegsFromJSON, ListVaultMarketPredictionComboRfqsItemLegsToJSON } from './ListVaultMarketPredictionComboRfqsItemLegs.ts';
import { ListVaultMarketPredictionComboRfqsItemQuotes, ListVaultMarketPredictionComboRfqsItemQuotesFromJSON, ListVaultMarketPredictionComboRfqsItemQuotesToJSON } from './ListVaultMarketPredictionComboRfqsItemQuotes.ts';
export interface ListVaultMarketPredictionComboRfqsItem {
	id: string;
	venue: ListVaultMarketPredictionComboRfqsItemVenueEnum;
	playMoney: boolean;
	legs: Array<ListVaultMarketPredictionComboRfqsItemLegs>;
	contracts: number;
	fairBps?: number | null;
	status: string;
	expiresAt: string;
	comboId?: string | null;
	mine: boolean;
	limitCents?: number | null;
	quotes: Array<ListVaultMarketPredictionComboRfqsItemQuotes>;
	createdAt: string;
}
export enum ListVaultMarketPredictionComboRfqsItemVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function ListVaultMarketPredictionComboRfqsItemFromJSON(json: any): ListVaultMarketPredictionComboRfqsItem {
	return ListVaultMarketPredictionComboRfqsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionComboRfqsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionComboRfqsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'playMoney': json['playMoney'],
		'legs': ((json['legs'] as Array<any>).map(ListVaultMarketPredictionComboRfqsItemLegsFromJSON)),
		'contracts': json['contracts'],
		'fairBps': json['fairBps'] ?? undefined,
		'status': json['status'],
		'expiresAt': json['expiresAt'],
		'comboId': json['comboId'] ?? undefined,
		'mine': json['mine'],
		'limitCents': json['limitCents'] ?? undefined,
		'quotes': ((json['quotes'] as Array<any>).map(ListVaultMarketPredictionComboRfqsItemQuotesFromJSON)),
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketPredictionComboRfqsItemToJSON(value?: ListVaultMarketPredictionComboRfqsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'playMoney': value.playMoney,
		'legs': ((value.legs as Array<any>).map(ListVaultMarketPredictionComboRfqsItemLegsToJSON)),
		'contracts': value.contracts,
		'fairBps': value.fairBps,
		'status': value.status,
		'expiresAt': value.expiresAt,
		'comboId': value.comboId,
		'mine': value.mine,
		'limitCents': value.limitCents,
		'quotes': ((value.quotes as Array<any>).map(ListVaultMarketPredictionComboRfqsItemQuotesToJSON)),
		'createdAt': value.createdAt,
	};
}
