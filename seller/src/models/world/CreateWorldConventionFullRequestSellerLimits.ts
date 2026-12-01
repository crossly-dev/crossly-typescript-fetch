export interface CreateWorldConventionFullRequestSellerLimits {
	maxSellers?: number | null;
	perSellerBooths?: number;
	/** Market category slugs exhibitors must sell in; empty = any. */
	categories?: Array<string>;
}
export function CreateWorldConventionFullRequestSellerLimitsFromJSON(json: any): CreateWorldConventionFullRequestSellerLimits {
	return CreateWorldConventionFullRequestSellerLimitsFromJSONTyped(json, false);
}
export function CreateWorldConventionFullRequestSellerLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequestSellerLimits {
	if (json == null) return json;
	return {
		'maxSellers': json['maxSellers'] ?? undefined,
		'perSellerBooths': json['perSellerBooths'] ?? undefined,
		'categories': json['categories'] ?? undefined,
	};
}
export function CreateWorldConventionFullRequestSellerLimitsToJSON(value?: CreateWorldConventionFullRequestSellerLimits | null): any {
	if (value == null) return value;
	return {
		'maxSellers': value.maxSellers,
		'perSellerBooths': value.perSellerBooths,
		'categories': value.categories,
	};
}
