export interface CreateVaultMarketProOrderResponse {
	id: string;
	clientOrderId?: string | null;
	source: string;
	bookKey: string;
	side: CreateVaultMarketProOrderResponseSideEnum;
	type: CreateVaultMarketProOrderResponseTypeEnum;
	tif: CreateVaultMarketProOrderResponseTifEnum;
	postOnly: boolean;
	quantity: number;
	filledQuantity: number;
	avgFillCents?: number | null;
	limitCents?: number | null;
	stopCents?: number | null;
	displayQuantity?: number | null;
	algo?: CreateVaultMarketProOrderResponseAlgoEnum;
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
export enum CreateVaultMarketProOrderResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketProOrderResponseTypeEnum {
	Limit = 'limit',
	Market = 'market',
	Stop = 'stop',
	StopLimit = 'stop_limit'
}/**
*/
export enum CreateVaultMarketProOrderResponseTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc',
	Fok = 'fok'
}/**
*/
export enum CreateVaultMarketProOrderResponseAlgoEnum {
	Twap = 'twap',
	Vwap = 'vwap'
}
export function CreateVaultMarketProOrderResponseFromJSON(json: any): CreateVaultMarketProOrderResponse {
	return CreateVaultMarketProOrderResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketProOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOrderResponse {
	if (json == null) return json;
	return {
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
export function CreateVaultMarketProOrderResponseToJSON(value?: CreateVaultMarketProOrderResponse | null): any {
	if (value == null) return value;
	return {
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
