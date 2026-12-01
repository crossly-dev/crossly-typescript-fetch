export interface ListVaultMarketShareCardsItemChange {
	bps?: number | null;
	/** What the % is measured from. */
	since?: ListVaultMarketShareCardsItemChangeSinceEnum;
	sinceAt?: string | null;
	state: ListVaultMarketShareCardsItemChangeStateEnum;
	side?: ListVaultMarketShareCardsItemChangeSideEnum;
}
export enum ListVaultMarketShareCardsItemChangeSinceEnum {
	Fill = 'fill',
	Entry = 'entry',
	Cost = 'cost',
	Inception = 'inception'
}/**
*/
export enum ListVaultMarketShareCardsItemChangeStateEnum {
	Live = 'live',
	Open = 'open',
	Closed = 'closed',
	Sold = 'sold',
	Held = 'held',
	Gone = 'gone'
}/**
*/
export enum ListVaultMarketShareCardsItemChangeSideEnum {
	Short = 'short',
	Long = 'long',
	Own = 'own'
}
export function ListVaultMarketShareCardsItemChangeFromJSON(json: any): ListVaultMarketShareCardsItemChange {
	return ListVaultMarketShareCardsItemChangeFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemChangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemChange {
	if (json == null) return json;
	return {
		'bps': json['bps'] ?? undefined,
		'since': json['since'] ?? undefined,
		'sinceAt': json['sinceAt'] ?? undefined,
		'state': json['state'],
		'side': json['side'] ?? undefined,
	};
}
export function ListVaultMarketShareCardsItemChangeToJSON(value?: ListVaultMarketShareCardsItemChange | null): any {
	if (value == null) return value;
	return {
		'bps': value.bps,
		'since': value.since,
		'sinceAt': value.sinceAt,
		'state': value.state,
		'side': value.side,
	};
}
