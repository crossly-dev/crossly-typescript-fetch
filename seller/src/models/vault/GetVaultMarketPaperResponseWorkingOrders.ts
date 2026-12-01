export interface GetVaultMarketPaperResponseWorkingOrders {
	name?: string | null;
	id: string;
	bookKey: string;
	side: GetVaultMarketPaperResponseWorkingOrdersSideEnum;
	type: GetVaultMarketPaperResponseWorkingOrdersTypeEnum;
	tif: GetVaultMarketPaperResponseWorkingOrdersTifEnum;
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
export enum GetVaultMarketPaperResponseWorkingOrdersSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum GetVaultMarketPaperResponseWorkingOrdersTypeEnum {
	Limit = 'limit',
	Market = 'market'
}/**
*/
export enum GetVaultMarketPaperResponseWorkingOrdersTifEnum {
	Gtc = 'gtc',
	Ioc = 'ioc'
}
export function GetVaultMarketPaperResponseWorkingOrdersFromJSON(json: any): GetVaultMarketPaperResponseWorkingOrders {
	return GetVaultMarketPaperResponseWorkingOrdersFromJSONTyped(json, false);
}
export function GetVaultMarketPaperResponseWorkingOrdersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPaperResponseWorkingOrders {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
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
export function GetVaultMarketPaperResponseWorkingOrdersToJSON(value?: GetVaultMarketPaperResponseWorkingOrders | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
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
