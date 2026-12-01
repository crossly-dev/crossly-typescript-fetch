export interface ListDiscountCodesItemRulesDisplay {
	badge: boolean;
	banner: boolean;
	bannerText?: string | null;
	/** Code only: never advertised anywhere. */
	hidden: boolean;
}
export function ListDiscountCodesItemRulesDisplayFromJSON(json: any): ListDiscountCodesItemRulesDisplay {
	return ListDiscountCodesItemRulesDisplayFromJSONTyped(json, false);
}
export function ListDiscountCodesItemRulesDisplayFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesDisplay {
	if (json == null) return json;
	return {
		'badge': json['badge'],
		'banner': json['banner'],
		'bannerText': json['bannerText'] ?? undefined,
		'hidden': json['hidden'],
	};
}
export function ListDiscountCodesItemRulesDisplayToJSON(value?: ListDiscountCodesItemRulesDisplay | null): any {
	if (value == null) return value;
	return {
		'badge': value.badge,
		'banner': value.banner,
		'bannerText': value.bannerText,
		'hidden': value.hidden,
	};
}
