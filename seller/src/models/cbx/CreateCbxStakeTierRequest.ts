export interface CreateCbxStakeTierRequest {
	slug: string;
	label: string;
	minBaseUnits: any | null;
	feeDiscountBps?: number;
	earnBoostBps?: number;
	cooldownDays?: number;
}
export function CreateCbxStakeTierRequestFromJSON(json: any): CreateCbxStakeTierRequest {
	return CreateCbxStakeTierRequestFromJSONTyped(json, false);
}
export function CreateCbxStakeTierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'label': json['label'],
		'minBaseUnits': json['minBaseUnits'],
		'feeDiscountBps': json['feeDiscountBps'] ?? undefined,
		'earnBoostBps': json['earnBoostBps'] ?? undefined,
		'cooldownDays': json['cooldownDays'] ?? undefined,
	};
}
export function CreateCbxStakeTierRequestToJSON(value?: CreateCbxStakeTierRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'label': value.label,
		'minBaseUnits': value.minBaseUnits,
		'feeDiscountBps': value.feeDiscountBps,
		'earnBoostBps': value.earnBoostBps,
		'cooldownDays': value.cooldownDays,
	};
}
