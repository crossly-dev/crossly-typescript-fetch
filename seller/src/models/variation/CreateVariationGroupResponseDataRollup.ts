export interface CreateVariationGroupResponseDataRollup {
	memberCount: number;
	fromPriceCents?: number | null;
	status: string;
	availableUnits: number;
	needsAttention: number;
}
export function CreateVariationGroupResponseDataRollupFromJSON(json: any): CreateVariationGroupResponseDataRollup {
	return CreateVariationGroupResponseDataRollupFromJSONTyped(json, false);
}
export function CreateVariationGroupResponseDataRollupFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponseDataRollup {
	if (json == null) return json;
	return {
		'memberCount': json['memberCount'],
		'fromPriceCents': json['fromPriceCents'] ?? undefined,
		'status': json['status'],
		'availableUnits': json['availableUnits'],
		'needsAttention': json['needsAttention'],
	};
}
export function CreateVariationGroupResponseDataRollupToJSON(value?: CreateVariationGroupResponseDataRollup | null): any {
	if (value == null) return value;
	return {
		'memberCount': value.memberCount,
		'fromPriceCents': value.fromPriceCents,
		'status': value.status,
		'availableUnits': value.availableUnits,
		'needsAttention': value.needsAttention,
	};
}
