export interface CreateSandboxSimulateListingSoldOutRequest {
	listingId: string;
	platform: string;
}
export function CreateSandboxSimulateListingSoldOutRequestFromJSON(json: any): CreateSandboxSimulateListingSoldOutRequest {
	return CreateSandboxSimulateListingSoldOutRequestFromJSONTyped(json, false);
}
export function CreateSandboxSimulateListingSoldOutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateListingSoldOutRequest {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'platform': json['platform'],
	};
}
export function CreateSandboxSimulateListingSoldOutRequestToJSON(value?: CreateSandboxSimulateListingSoldOutRequest | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'platform': value.platform,
	};
}
