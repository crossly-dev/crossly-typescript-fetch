export interface UpdatePolicyPresetRequest {
	name?: string;
	policy?: { [key: string]: any; };
	isDefault?: boolean;
}
export function UpdatePolicyPresetRequestFromJSON(json: any): UpdatePolicyPresetRequest {
	return UpdatePolicyPresetRequestFromJSONTyped(json, false);
}
export function UpdatePolicyPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'policy': json['policy'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function UpdatePolicyPresetRequestToJSON(value?: UpdatePolicyPresetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'policy': value.policy,
		'isDefault': value.isDefault,
	};
}
