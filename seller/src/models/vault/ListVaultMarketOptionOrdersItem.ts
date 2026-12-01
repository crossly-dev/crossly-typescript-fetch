export interface ListVaultMarketOptionOrdersItem {
	symbol: string;
	id: string;
	contractId: string;
	venue: ListVaultMarketOptionOrdersItemVenueEnum;
	side: ListVaultMarketOptionOrdersItemSideEnum;
	priceCents: number;
	qtyMilli: number;
	filledMilli: number;
	tif: ListVaultMarketOptionOrdersItemTifEnum;
	postOnly: boolean;
	expiresAt?: string | null;
	status: ListVaultMarketOptionOrdersItemStatusEnum;
	cancelReason?: string | null;
	quoteMode: ListVaultMarketOptionOrdersItemQuoteModeEnum;
	iv?: number | null;
	source: string;
	forced: boolean;
	clientOrderId?: string | null;
	partnerOrderRef?: string | null;
	holderAccountId?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum ListVaultMarketOptionOrdersItemVenueEnum {
	Self = 'self',
	Partner = 'partner'
}/**
*/
export enum ListVaultMarketOptionOrdersItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum ListVaultMarketOptionOrdersItemTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}/**
*/
export enum ListVaultMarketOptionOrdersItemStatusEnum {
	Cancelled = 'cancelled',
	Rejected = 'rejected',
	Filled = 'filled',
	Working = 'working',
	PartiallyFilled = 'partially_filled',
	Routed = 'routed'
}/**
*/
export enum ListVaultMarketOptionOrdersItemQuoteModeEnum {
	Price = 'price',
	Iv = 'iv'
}
export function ListVaultMarketOptionOrdersItemFromJSON(json: any): ListVaultMarketOptionOrdersItem {
	return ListVaultMarketOptionOrdersItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionOrdersItem {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'id': json['id'],
		'contractId': json['contractId'],
		'venue': json['venue'],
		'side': json['side'],
		'priceCents': json['priceCents'],
		'qtyMilli': json['qtyMilli'],
		'filledMilli': json['filledMilli'],
		'tif': json['tif'],
		'postOnly': json['postOnly'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'status': json['status'],
		'cancelReason': json['cancelReason'] ?? undefined,
		'quoteMode': json['quoteMode'],
		'iv': json['iv'] ?? undefined,
		'source': json['source'],
		'forced': json['forced'],
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'partnerOrderRef': json['partnerOrderRef'] ?? undefined,
		'holderAccountId': json['holderAccountId'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListVaultMarketOptionOrdersItemToJSON(value?: ListVaultMarketOptionOrdersItem | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'id': value.id,
		'contractId': value.contractId,
		'venue': value.venue,
		'side': value.side,
		'priceCents': value.priceCents,
		'qtyMilli': value.qtyMilli,
		'filledMilli': value.filledMilli,
		'tif': value.tif,
		'postOnly': value.postOnly,
		'expiresAt': value.expiresAt,
		'status': value.status,
		'cancelReason': value.cancelReason,
		'quoteMode': value.quoteMode,
		'iv': value.iv,
		'source': value.source,
		'forced': value.forced,
		'clientOrderId': value.clientOrderId,
		'partnerOrderRef': value.partnerOrderRef,
		'holderAccountId': value.holderAccountId,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
