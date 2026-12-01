export interface CreatePolicyPresetRequest {
	kind: CreatePolicyPresetRequestKindEnum;
	name: string;
	/** Absent or {} = a copy of the current default of this kind (else a starter policy). */
	policy?: { [key: string]: any; };
	isDefault?: boolean;
}
export enum CreatePolicyPresetRequestKindEnum {
	Shipping = 'shipping',
	Pricing = 'pricing',
	Return = 'return',
	Payment = 'payment'
}
export function CreatePolicyPresetRequestFromJSON(json: any): CreatePolicyPresetRequest {
	return CreatePolicyPresetRequestFromJSONTyped(json, false);
}
export function CreatePolicyPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyPresetRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'name': json['name'],
		'policy': json['policy'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function CreatePolicyPresetRequestToJSON(value?: CreatePolicyPresetRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'name': value.name,
		'policy': value.policy,
		'isDefault': value.isDefault,
	};
}
