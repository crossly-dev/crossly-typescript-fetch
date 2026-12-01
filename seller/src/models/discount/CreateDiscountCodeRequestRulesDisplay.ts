export interface CreateDiscountCodeRequestRulesDisplay {
	badge?: boolean;
	banner?: boolean;
	bannerText?: string | null;
	/** Code only: never advertised anywhere. */
	hidden?: boolean;
}
export function CreateDiscountCodeRequestRulesDisplayFromJSON(json: any): CreateDiscountCodeRequestRulesDisplay {
	return CreateDiscountCodeRequestRulesDisplayFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesDisplayFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesDisplay {
	if (json == null) return json;
	return {
		'badge': json['badge'] ?? undefined,
		'banner': json['banner'] ?? undefined,
		'bannerText': json['bannerText'] ?? undefined,
		'hidden': json['hidden'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesDisplayToJSON(value?: CreateDiscountCodeRequestRulesDisplay | null): any {
	if (value == null) return value;
	return {
		'badge': value.badge,
		'banner': value.banner,
		'bannerText': value.bannerText,
		'hidden': value.hidden,
	};
}
