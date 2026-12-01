export interface CreateVaultMarketSharePaperSerySubscribeRequest {
	shares: number;
}
export function CreateVaultMarketSharePaperSerySubscribeRequestFromJSON(json: any): CreateVaultMarketSharePaperSerySubscribeRequest {
	return CreateVaultMarketSharePaperSerySubscribeRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketSharePaperSerySubscribeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSharePaperSerySubscribeRequest {
	if (json == null) return json;
	return {
		'shares': json['shares'],
	};
}
export function CreateVaultMarketSharePaperSerySubscribeRequestToJSON(value?: CreateVaultMarketSharePaperSerySubscribeRequest | null): any {
	if (value == null) return value;
	return {
		'shares': value.shares,
	};
}
