export interface CreateVaultMarketShareSeryWatchRequest {
	kind: CreateVaultMarketShareSeryWatchRequestKindEnum;
	shares?: number | null;
}
export enum CreateVaultMarketShareSeryWatchRequestKindEnum {
	Notify = 'notify',
	Waitlist = 'waitlist'
}
export function CreateVaultMarketShareSeryWatchRequestFromJSON(json: any): CreateVaultMarketShareSeryWatchRequest {
	return CreateVaultMarketShareSeryWatchRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryWatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryWatchRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'shares': json['shares'] ?? undefined,
	};
}
export function CreateVaultMarketShareSeryWatchRequestToJSON(value?: CreateVaultMarketShareSeryWatchRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'shares': value.shares,
	};
}
