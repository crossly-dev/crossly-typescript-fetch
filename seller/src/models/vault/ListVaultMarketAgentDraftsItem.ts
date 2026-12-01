import { ListVaultMarketAgentDraftsItemOrderBody, ListVaultMarketAgentDraftsItemOrderBodyFromJSON, ListVaultMarketAgentDraftsItemOrderBodyToJSON } from './ListVaultMarketAgentDraftsItemOrderBody.ts';
export interface ListVaultMarketAgentDraftsItem {
	id: string;
	bookKey: string;
	title: string;
	side: ListVaultMarketAgentDraftsItemSideEnum;
	quantity: number;
	limitCents: number;
	notionalCents: number;
	funding: ListVaultMarketAgentDraftsItemFundingEnum;
	cardLabel?: string | null;
	markCents?: number | null;
	bestBidCents?: number | null;
	bestAskCents?: number | null;
	/** Fills at once at up to the limit (a buy at or over the lowest ask, a sell at or under the best bid). */
	marketable: boolean;
	status: ListVaultMarketAgentDraftsItemStatusEnum;
	orderId?: string | null;
	rejectReason?: string | null;
	expiresAt: string;
	notes: Array<string>;
	marketHref: string;
	orderBody: ListVaultMarketAgentDraftsItemOrderBody;
	completeWith: string;
}
export enum ListVaultMarketAgentDraftsItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum ListVaultMarketAgentDraftsItemFundingEnum {
	Vault = 'vault',
	Card = 'card',
	Custodian = 'custodian'
}/**
*/
export enum ListVaultMarketAgentDraftsItemStatusEnum {
	Expired = 'expired',
	Cancelled = 'cancelled',
	Drafted = 'drafted',
	Rejected = 'rejected',
	Placing = 'placing',
	Placed = 'placed'
}
export function ListVaultMarketAgentDraftsItemFromJSON(json: any): ListVaultMarketAgentDraftsItem {
	return ListVaultMarketAgentDraftsItemFromJSONTyped(json, false);
}
export function ListVaultMarketAgentDraftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAgentDraftsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'bookKey': json['bookKey'],
		'title': json['title'],
		'side': json['side'],
		'quantity': json['quantity'],
		'limitCents': json['limitCents'],
		'notionalCents': json['notionalCents'],
		'funding': json['funding'],
		'cardLabel': json['cardLabel'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'bestBidCents': json['bestBidCents'] ?? undefined,
		'bestAskCents': json['bestAskCents'] ?? undefined,
		'marketable': json['marketable'],
		'status': json['status'],
		'orderId': json['orderId'] ?? undefined,
		'rejectReason': json['rejectReason'] ?? undefined,
		'expiresAt': json['expiresAt'],
		'notes': json['notes'],
		'marketHref': json['marketHref'],
		'orderBody': ListVaultMarketAgentDraftsItemOrderBodyFromJSON(json['orderBody']),
		'completeWith': json['completeWith'],
	};
}
export function ListVaultMarketAgentDraftsItemToJSON(value?: ListVaultMarketAgentDraftsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'title': value.title,
		'side': value.side,
		'quantity': value.quantity,
		'limitCents': value.limitCents,
		'notionalCents': value.notionalCents,
		'funding': value.funding,
		'cardLabel': value.cardLabel,
		'markCents': value.markCents,
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
		'marketable': value.marketable,
		'status': value.status,
		'orderId': value.orderId,
		'rejectReason': value.rejectReason,
		'expiresAt': value.expiresAt,
		'notes': value.notes,
		'marketHref': value.marketHref,
		'orderBody': ListVaultMarketAgentDraftsItemOrderBodyToJSON(value.orderBody),
		'completeWith': value.completeWith,
	};
}
