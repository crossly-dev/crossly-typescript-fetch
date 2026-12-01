export interface CreateCbxEarnTierRequest {
	slug: string;
	label: string;
	maturationDays: number;
	earnRateBps: number;
	isDefault?: boolean;
}
export function CreateCbxEarnTierRequestFromJSON(json: any): CreateCbxEarnTierRequest {
	return CreateCbxEarnTierRequestFromJSONTyped(json, false);
}
export function CreateCbxEarnTierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxEarnTierRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'label': json['label'],
		'maturationDays': json['maturationDays'],
		'earnRateBps': json['earnRateBps'],
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function CreateCbxEarnTierRequestToJSON(value?: CreateCbxEarnTierRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'label': value.label,
		'maturationDays': value.maturationDays,
		'earnRateBps': value.earnRateBps,
		'isDefault': value.isDefault,
	};
}
