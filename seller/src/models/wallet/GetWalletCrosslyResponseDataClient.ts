export interface GetWalletCrosslyResponseDataClient {
	provider: string;
	appId: string;
}
export function GetWalletCrosslyResponseDataClientFromJSON(json: any): GetWalletCrosslyResponseDataClient {
	return GetWalletCrosslyResponseDataClientFromJSONTyped(json, false);
}
export function GetWalletCrosslyResponseDataClientFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWalletCrosslyResponseDataClient {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'appId': json['appId'],
	};
}
export function GetWalletCrosslyResponseDataClientToJSON(value?: GetWalletCrosslyResponseDataClient | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'appId': value.appId,
	};
}
