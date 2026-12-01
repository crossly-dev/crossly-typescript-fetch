export interface CreateVaultMarketShareSeryUnwatchRequest {
	kind: CreateVaultMarketShareSeryUnwatchRequestKindEnum;
}
export enum CreateVaultMarketShareSeryUnwatchRequestKindEnum {
	Notify = 'notify',
	Waitlist = 'waitlist'
}
export function CreateVaultMarketShareSeryUnwatchRequestFromJSON(json: any): CreateVaultMarketShareSeryUnwatchRequest {
	return CreateVaultMarketShareSeryUnwatchRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryUnwatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryUnwatchRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
	};
}
export function CreateVaultMarketShareSeryUnwatchRequestToJSON(value?: CreateVaultMarketShareSeryUnwatchRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
	};
}
