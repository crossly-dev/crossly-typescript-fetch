export interface CreateDetectedEventRuleCopyRequest {
	storefrontIds: Array<string>;
	overwrite?: boolean;
}
export function CreateDetectedEventRuleCopyRequestFromJSON(json: any): CreateDetectedEventRuleCopyRequest {
	return CreateDetectedEventRuleCopyRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyRequest {
	if (json == null) return json;
	return {
		'storefrontIds': json['storefrontIds'],
		'overwrite': json['overwrite'] ?? undefined,
	};
}
export function CreateDetectedEventRuleCopyRequestToJSON(value?: CreateDetectedEventRuleCopyRequest | null): any {
	if (value == null) return value;
	return {
		'storefrontIds': value.storefrontIds,
		'overwrite': value.overwrite,
	};
}
