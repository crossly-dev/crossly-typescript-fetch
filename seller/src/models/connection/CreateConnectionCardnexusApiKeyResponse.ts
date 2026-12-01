export interface CreateConnectionCardnexusApiKeyResponse {
	accountId: string;
	username: string;
	sellerCurrency?: string | null;
	sellerStatus?: CreateConnectionCardnexusApiKeyResponseSellerStatusEnum;
	mode: CreateConnectionCardnexusApiKeyResponseModeEnum;
	connected: boolean;
	platform: string;
}
export enum CreateConnectionCardnexusApiKeyResponseSellerStatusEnum {
	Live = 'live',
	Staged = 'staged'
}/**
*/
export enum CreateConnectionCardnexusApiKeyResponseModeEnum {
	ApiKey = 'api_key',
	Integration = 'integration'
}
export function CreateConnectionCardnexusApiKeyResponseFromJSON(json: any): CreateConnectionCardnexusApiKeyResponse {
	return CreateConnectionCardnexusApiKeyResponseFromJSONTyped(json, false);
}
export function CreateConnectionCardnexusApiKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionCardnexusApiKeyResponse {
	if (json == null) return json;
	return {
		'accountId': json['accountId'],
		'username': json['username'],
		'sellerCurrency': json['sellerCurrency'] ?? undefined,
		'sellerStatus': json['sellerStatus'] ?? undefined,
		'mode': json['mode'],
		'connected': json['connected'],
		'platform': json['platform'],
	};
}
export function CreateConnectionCardnexusApiKeyResponseToJSON(value?: CreateConnectionCardnexusApiKeyResponse | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
		'username': value.username,
		'sellerCurrency': value.sellerCurrency,
		'sellerStatus': value.sellerStatus,
		'mode': value.mode,
		'connected': value.connected,
		'platform': value.platform,
	};
}
