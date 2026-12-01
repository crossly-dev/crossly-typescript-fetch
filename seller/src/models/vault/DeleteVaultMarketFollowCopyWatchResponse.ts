export interface DeleteVaultMarketFollowCopyWatchResponse {
	watching: boolean;
	handle: string;
}
export function DeleteVaultMarketFollowCopyWatchResponseFromJSON(json: any): DeleteVaultMarketFollowCopyWatchResponse {
	return DeleteVaultMarketFollowCopyWatchResponseFromJSONTyped(json, false);
}
export function DeleteVaultMarketFollowCopyWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteVaultMarketFollowCopyWatchResponse {
	if (json == null) return json;
	return {
		'watching': json['watching'],
		'handle': json['handle'],
	};
}
export function DeleteVaultMarketFollowCopyWatchResponseToJSON(value?: DeleteVaultMarketFollowCopyWatchResponse | null): any {
	if (value == null) return value;
	return {
		'watching': value.watching,
		'handle': value.handle,
	};
}
