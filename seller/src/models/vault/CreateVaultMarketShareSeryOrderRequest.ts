export interface CreateVaultMarketShareSeryOrderRequest {
	side: CreateVaultMarketShareSeryOrderRequestSideEnum;
	type: CreateVaultMarketShareSeryOrderRequestTypeEnum;
	tif?: CreateVaultMarketShareSeryOrderRequestTifEnum;
	shares?: number | null;
	amountCents?: number | null;
	limitCents?: number | null;
	expiresAt?: any | null;
	postOnly?: boolean | null;
	requestId?: any | null;
	jointVaultId?: any | null;
}
export enum CreateVaultMarketShareSeryOrderRequestSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketShareSeryOrderRequestTypeEnum {
	Limit = 'limit',
	Market = 'market'
}/**
*/
export enum CreateVaultMarketShareSeryOrderRequestTifEnum {
	Gtc = 'gtc',
	Gtd = 'gtd',
	Ioc = 'ioc'
}
export function CreateVaultMarketShareSeryOrderRequestFromJSON(json: any): CreateVaultMarketShareSeryOrderRequest {
	return CreateVaultMarketShareSeryOrderRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryOrderRequest {
	if (json == null) return json;
	return {
		'side': json['side'],
		'type': json['type'],
		'tif': json['tif'] ?? undefined,
		'shares': json['shares'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'limitCents': json['limitCents'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'postOnly': json['postOnly'] ?? undefined,
		'requestId': json['requestId'] ?? undefined,
		'jointVaultId': json['jointVaultId'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryOrderRequestToJSON(value?: CreateVaultMarketShareSeryOrderRequest | null): any {
	if (value == null) return value;
	return {
		'side': value.side,
		'type': value.type,
		'tif': value.tif,
		'shares': value.shares,
		'amountCents': value.amountCents,
		'limitCents': value.limitCents,
		'expiresAt': value.expiresAt,
		'postOnly': value.postOnly,
		'requestId': value.requestId,
		'jointVaultId': value.jointVaultId,
	};
}
