/** When it did not apply: how far the cart is from it. */
export interface CreatePromoRulePreviewResponseDataAppliedShort {
	items?: number | null;
	cents?: number | null;
}
export function CreatePromoRulePreviewResponseDataAppliedShortFromJSON(json: any): CreatePromoRulePreviewResponseDataAppliedShort {
	return CreatePromoRulePreviewResponseDataAppliedShortFromJSONTyped(json, false);
}
export function CreatePromoRulePreviewResponseDataAppliedShortFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseDataAppliedShort {
	if (json == null) return json;
	return {
		'items': json['items'] ?? undefined,
		'cents': json['cents'] ?? undefined,
	};
}
export function CreatePromoRulePreviewResponseDataAppliedShortToJSON(value?: CreatePromoRulePreviewResponseDataAppliedShort | null): any {
	if (value == null) return value;
	return {
		'items': value.items,
		'cents': value.cents,
	};
}
