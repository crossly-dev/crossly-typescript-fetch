export interface CreateVaultMarketShareSerySubscribeRequest {
	shares: number;
	requestId?: any | null;
	jointVaultId?: any | null;
}
export function CreateVaultMarketShareSerySubscribeRequestFromJSON(json: any): CreateVaultMarketShareSerySubscribeRequest {
	return CreateVaultMarketShareSerySubscribeRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSerySubscribeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSerySubscribeRequest {
	if (json == null) return json;
	return {
		'shares': json['shares'],
		'requestId': json['requestId'] ?? undefined,
		'jointVaultId': json['jointVaultId'] ?? undefined,
	};
}
export function CreateVaultMarketShareSerySubscribeRequestToJSON(value?: CreateVaultMarketShareSerySubscribeRequest | null): any {
	if (value == null) return value;
	return {
		'shares': value.shares,
		'requestId': value.requestId,
		'jointVaultId': value.jointVaultId,
	};
}
