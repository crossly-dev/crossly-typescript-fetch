export interface CreateVariationGroupRequestRule {
	minQty?: number;
	minSpendCents?: number;
	note?: string;
	allowPairWithAnyItem?: boolean;
}
export function CreateVariationGroupRequestRuleFromJSON(json: any): CreateVariationGroupRequestRule {
	return CreateVariationGroupRequestRuleFromJSONTyped(json, false);
}
export function CreateVariationGroupRequestRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupRequestRule {
	if (json == null) return json;
	return {
		'minQty': json['minQty'] ?? undefined,
		'minSpendCents': json['minSpendCents'] ?? undefined,
		'note': json['note'] ?? undefined,
		'allowPairWithAnyItem': json['allowPairWithAnyItem'] ?? undefined,
	};
}
export function CreateVariationGroupRequestRuleToJSON(value?: CreateVariationGroupRequestRule | null): any {
	if (value == null) return value;
	return {
		'minQty': value.minQty,
		'minSpendCents': value.minSpendCents,
		'note': value.note,
		'allowPairWithAnyItem': value.allowPairWithAnyItem,
	};
}
