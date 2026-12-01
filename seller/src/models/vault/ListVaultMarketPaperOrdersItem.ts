export interface ListVaultMarketPaperOrdersItem {
	id: string;
	bookKey: string;
	side: ListVaultMarketPaperOrdersItemSideEnum;
	type: ListVaultMarketPaperOrdersItemTypeEnum;
	tif: ListVaultMarketPaperOrdersItemTifEnum;
	limitCents?: number | null;
	quantity: number;
	filledQuantity: number;
	status: string;
	queueAtPlace: number;
	queueAhead: number;
	clientOrderId?: string | null;
	cancelReason?: string | null;
	expiresAt?: string | null;
	createdAt: string;
	doneAt?: string | null;
	playMoney: boolean;
}
export enum ListVaultMarketPaperOrdersItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum ListVaultMarketPaperOrdersItemTypeEnum {
	Limit = 'limit',
	Market = 'market'
}/**
*/
export enum ListVaultMarketPaperOrdersItemTifEnum {
	Gtc = 'gtc',
	Ioc = 'ioc'
}
export function ListVaultMarketPaperOrdersItemFromJSON(json: any): ListVaultMarketPaperOrdersItem {
	return ListVaultMarketPaperOrdersItemFromJSONTyped(json, false);
}
export function ListVaultMarketPaperOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPaperOrdersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'bookKey': json['bookKey'],
		'side': json['side'],
		'type': json['type'],
		'tif': json['tif'],
		'limitCents': json['limitCents'] ?? undefined,
		'quantity': json['quantity'],
		'filledQuantity': json['filledQuantity'],
		'status': json['status'],
		'queueAtPlace': json['queueAtPlace'],
		'queueAhead': json['queueAhead'],
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'cancelReason': json['cancelReason'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'doneAt': json['doneAt'] ?? undefined,
		'playMoney': json['playMoney'],
	};
}
export function ListVaultMarketPaperOrdersItemToJSON(value?: ListVaultMarketPaperOrdersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'side': value.side,
		'type': value.type,
		'tif': value.tif,
		'limitCents': value.limitCents,
		'quantity': value.quantity,
		'filledQuantity': value.filledQuantity,
		'status': value.status,
		'queueAtPlace': value.queueAtPlace,
		'queueAhead': value.queueAhead,
		'clientOrderId': value.clientOrderId,
		'cancelReason': value.cancelReason,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
		'doneAt': value.doneAt,
		'playMoney': value.playMoney,
	};
}
