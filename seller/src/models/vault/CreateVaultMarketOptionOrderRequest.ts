export interface CreateVaultMarketOptionOrderRequest {
	contractId: string;
	side: CreateVaultMarketOptionOrderRequestSideEnum;
	quantity: number;
	quoteMode?: CreateVaultMarketOptionOrderRequestQuoteModeEnum;
	priceCents?: number;
	iv?: number;
	subaccountId?: string | null;
	tif?: CreateVaultMarketOptionOrderRequestTifEnum;
	postOnly?: boolean;
	expiresAt?: string | null;
	clientOrderId?: string | null;
	/** Partner venue: the routing terms version you accept. */
	termsVersion?: string | null;
}
export enum CreateVaultMarketOptionOrderRequestSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionOrderRequestQuoteModeEnum {
	Price = 'price',
	Iv = 'iv'
}/**
*/
export enum CreateVaultMarketOptionOrderRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}
export function CreateVaultMarketOptionOrderRequestFromJSON(json: any): CreateVaultMarketOptionOrderRequest {
	return CreateVaultMarketOptionOrderRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionOrderRequest {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'side': json['side'],
		'quantity': json['quantity'],
		'quoteMode': json['quoteMode'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'iv': json['iv'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
		'tif': json['tif'] ?? undefined,
		'postOnly': json['postOnly'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
	};
}
export function CreateVaultMarketOptionOrderRequestToJSON(value?: CreateVaultMarketOptionOrderRequest | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'side': value.side,
		'quantity': value.quantity,
		'quoteMode': value.quoteMode,
		'priceCents': value.priceCents,
		'iv': value.iv,
		'subaccountId': value.subaccountId,
		'tif': value.tif,
		'postOnly': value.postOnly,
		'expiresAt': value.expiresAt,
		'clientOrderId': value.clientOrderId,
		'termsVersion': value.termsVersion,
	};
}
