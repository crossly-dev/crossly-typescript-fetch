export interface CreateVaultMarketProOrderRequest {
	bookKey: string;
	side: CreateVaultMarketProOrderRequestSideEnum;
	quantity: number;
	type?: CreateVaultMarketProOrderRequestTypeEnum;
	tif?: CreateVaultMarketProOrderRequestTifEnum;
	limitCents?: number;
	stopCents?: number;
	postOnly?: boolean;
	displayQuantity?: number;
	expiresAt?: string;
	algo?: CreateVaultMarketProOrderRequestAlgoEnum;
	algoEndsAt?: string;
	funding?: CreateVaultMarketProOrderRequestFundingEnum;
	stripePaymentMethodId?: string;
	clientOrderId?: string;
	subaccountId?: string;
}
export enum CreateVaultMarketProOrderRequestSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketProOrderRequestTypeEnum {
	Limit = 'limit',
	Market = 'market',
	Stop = 'stop',
	StopLimit = 'stop_limit'
}/**
*/
export enum CreateVaultMarketProOrderRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc',
	Fok = 'fok'
}/**
*/
export enum CreateVaultMarketProOrderRequestAlgoEnum {
	Twap = 'twap',
	Vwap = 'vwap'
}/**
*/
export enum CreateVaultMarketProOrderRequestFundingEnum {
	Card = 'card',
	Custodian = 'custodian'
}
export function CreateVaultMarketProOrderRequestFromJSON(json: any): CreateVaultMarketProOrderRequest {
	return CreateVaultMarketProOrderRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketProOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderRequest {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'side': json['side'],
		'quantity': json['quantity'],
		'type': json['type'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'limitCents': json['limitCents'] ?? undefined,
		'stopCents': json['stopCents'] ?? undefined,
		'postOnly': json['postOnly'] ?? undefined,
		'displayQuantity': json['displayQuantity'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'algo': json['algo'] ?? undefined,
		'algoEndsAt': json['algoEndsAt'] ?? undefined,
		'funding': json['funding'] ?? undefined,
		'stripePaymentMethodId': json['stripePaymentMethodId'] ?? undefined,
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketProOrderRequestToJSON(value?: CreateVaultMarketProOrderRequest | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'side': value.side,
		'quantity': value.quantity,
		'type': value.type,
		'tif': value.tif,
		'limitCents': value.limitCents,
		'stopCents': value.stopCents,
		'postOnly': value.postOnly,
		'displayQuantity': value.displayQuantity,
		'expiresAt': value.expiresAt,
		'algo': value.algo,
		'algoEndsAt': value.algoEndsAt,
		'funding': value.funding,
		'stripePaymentMethodId': value.stripePaymentMethodId,
		'clientOrderId': value.clientOrderId,
		'subaccountId': value.subaccountId,
	};
}
