export interface ListVaultMarketDealerBidsItem {
	dealerBid: boolean;
	bandId?: string | null;
	id: string;
	clientOrderId?: string | null;
	source: string;
	bookKey: string;
	side: ListVaultMarketDealerBidsItemSideEnum;
	type: ListVaultMarketDealerBidsItemTypeEnum;
	tif: ListVaultMarketDealerBidsItemTifEnum;
	postOnly: boolean;
	quantity: number;
	filledQuantity: number;
	avgFillCents?: number | null;
	limitCents?: number | null;
	stopCents?: number | null;
	displayQuantity?: number | null;
	algo?: ListVaultMarketDealerBidsItemAlgoEnum;
	algoEndsAt?: string | null;
	funding: string;
	status: string;
	rejectReason?: string | null;
	expiresAt?: string | null;
	createdAt: string;
	updatedAt: string;
	/** The firm sub-account's holder account it is booked to (null = your own account). */
	holderAccountId?: string | null;
}
export enum ListVaultMarketDealerBidsItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum ListVaultMarketDealerBidsItemTypeEnum {
	Limit = 'limit',
	Market = 'market',
	Stop = 'stop',
	StopLimit = 'stop_limit'
}/**
*/
export enum ListVaultMarketDealerBidsItemTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc',
	Fok = 'fok'
}/**
*/
export enum ListVaultMarketDealerBidsItemAlgoEnum {
	Twap = 'twap',
	Vwap = 'vwap'
}
export function ListVaultMarketDealerBidsItemFromJSON(json: any): ListVaultMarketDealerBidsItem {
	return ListVaultMarketDealerBidsItemFromJSONTyped(json, false);
}
export function ListVaultMarketDealerBidsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDealerBidsItem {
	if (json == null) return json;
	return {
		'dealerBid': json['dealerBid'],
		'bandId': json['bandId'] ?? undefined,
		'id': json['id'],
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'source': json['source'],
		'bookKey': json['bookKey'],
		'side': json['side'],
		'type': json['type'],
		'tif': json['tif'],
		'postOnly': json['postOnly'],
		'quantity': json['quantity'],
		'filledQuantity': json['filledQuantity'],
		'avgFillCents': json['avgFillCents'] ?? undefined,
		'limitCents': json['limitCents'] ?? undefined,
		'stopCents': json['stopCents'] ?? undefined,
		'displayQuantity': json['displayQuantity'] ?? undefined,
		'algo': json['algo'] ?? undefined,
		'algoEndsAt': json['algoEndsAt'] ?? undefined,
		'funding': json['funding'],
		'status': json['status'],
		'rejectReason': json['rejectReason'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'holderAccountId': json['holderAccountId'] ?? undefined,
	};
}
export function ListVaultMarketDealerBidsItemToJSON(value?: ListVaultMarketDealerBidsItem | null): any {
	if (value == null) return value;
	return {
		'dealerBid': value.dealerBid,
		'bandId': value.bandId,
		'id': value.id,
		'clientOrderId': value.clientOrderId,
		'source': value.source,
		'bookKey': value.bookKey,
		'side': value.side,
		'type': value.type,
		'tif': value.tif,
		'postOnly': value.postOnly,
		'quantity': value.quantity,
		'filledQuantity': value.filledQuantity,
		'avgFillCents': value.avgFillCents,
		'limitCents': value.limitCents,
		'stopCents': value.stopCents,
		'displayQuantity': value.displayQuantity,
		'algo': value.algo,
		'algoEndsAt': value.algoEndsAt,
		'funding': value.funding,
		'status': value.status,
		'rejectReason': value.rejectReason,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'holderAccountId': value.holderAccountId,
	};
}
