export interface CreateAutomaticDiscountRequestStacking {
	withAutomatic?: boolean;
	withLoyalty?: boolean;
	withOtherCodes?: boolean;
	/** Lower runs first when two discounts compete (0..100). */
	priority?: number;
}
export function CreateAutomaticDiscountRequestStackingFromJSON(json: any): CreateAutomaticDiscountRequestStacking {
	return CreateAutomaticDiscountRequestStackingFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountRequestStackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestStacking {
	if (json == null) return json;
	return {
		'withAutomatic': json['withAutomatic'] ?? undefined,
		'withLoyalty': json['withLoyalty'] ?? undefined,
		'withOtherCodes': json['withOtherCodes'] ?? undefined,
		'priority': json['priority'] ?? undefined,
	};
}
export function CreateAutomaticDiscountRequestStackingToJSON(value?: CreateAutomaticDiscountRequestStacking | null): any {
	if (value == null) return value;
	return {
		'withAutomatic': value.withAutomatic,
		'withLoyalty': value.withLoyalty,
		'withOtherCodes': value.withOtherCodes,
		'priority': value.priority,
	};
}
