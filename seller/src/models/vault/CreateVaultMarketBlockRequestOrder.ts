export interface CreateVaultMarketBlockRequestOrder {
	quantity: number;
	side: CreateVaultMarketBlockRequestOrderSideEnum;
	bookKey: string;
	expiresAt?: string;
	type?: CreateVaultMarketBlockRequestOrderTypeEnum;
	tif?: CreateVaultMarketBlockRequestOrderTifEnum;
	clientOrderId?: string;
	limitCents?: number;
	postOnly?: boolean;
	stopCents?: number;
	displayQuantity?: number;
	algo?: CreateVaultMarketBlockRequestOrderAlgoEnum;
	algoEndsAt?: string;
}
export enum CreateVaultMarketBlockRequestOrderSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderTypeEnum {
	Limit = 'limit',
	Market = 'market',
	Stop = 'stop',
	StopLimit = 'stop_limit'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc',
	Fok = 'fok'
}/**
*/
export enum CreateVaultMarketBlockRequestOrderAlgoEnum {
	Twap = 'twap',
	Vwap = 'vwap'
}
export function CreateVaultMarketBlockRequestOrderFromJSON(json: any): CreateVaultMarketBlockRequestOrder {
	return CreateVaultMarketBlockRequestOrderFromJSONTyped(json, false);
}
export function CreateVaultMarketBlockRequestOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockRequestOrder {
	if (json == null) return json;
	return {
		'quantity': json['quantity'],
		'side': json['side'],
		'bookKey': json['bookKey'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'type': json['type'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'limitCents': json['limitCents'] ?? undefined,
		'postOnly': json['postOnly'] ?? undefined,
		'stopCents': json['stopCents'] ?? undefined,
		'displayQuantity': json['displayQuantity'] ?? undefined,
		'algo': json['algo'] ?? undefined,
		'algoEndsAt': json['algoEndsAt'] ?? undefined,
	};
}
export function CreateVaultMarketBlockRequestOrderToJSON(value?: CreateVaultMarketBlockRequestOrder | null): any {
	if (value == null) return value;
	return {
		'quantity': value.quantity,
		'side': value.side,
		'bookKey': value.bookKey,
		'expiresAt': value.expiresAt,
		'type': value.type,
		'tif': value.tif,
		'clientOrderId': value.clientOrderId,
		'limitCents': value.limitCents,
		'postOnly': value.postOnly,
		'stopCents': value.stopCents,
		'displayQuantity': value.displayQuantity,
		'algo': value.algo,
		'algoEndsAt': value.algoEndsAt,
	};
}
