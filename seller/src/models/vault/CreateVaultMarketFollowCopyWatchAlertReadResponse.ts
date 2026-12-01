export interface CreateVaultMarketFollowCopyWatchAlertReadResponse {
	marked: number;
}
export function CreateVaultMarketFollowCopyWatchAlertReadResponseFromJSON(json: any): CreateVaultMarketFollowCopyWatchAlertReadResponse {
	return CreateVaultMarketFollowCopyWatchAlertReadResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketFollowCopyWatchAlertReadResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketFollowCopyWatchAlertReadResponse {
	if (json == null) return json;
	return {
		'marked': json['marked'],
	};
}
export function CreateVaultMarketFollowCopyWatchAlertReadResponseToJSON(value?: CreateVaultMarketFollowCopyWatchAlertReadResponse | null): any {
	if (value == null) return value;
	return {
		'marked': value.marked,
	};
}
