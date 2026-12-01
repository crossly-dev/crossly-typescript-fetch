export interface CreatePromoRuleRequestConditionsEligible {
	mode?: CreatePromoRuleRequestConditionsEligibleModeEnum;
	listingIds?: Array<string>;
	categories?: Array<string>;
	tags?: Array<string>;
	brands?: Array<string>;
	conditions?: Array<string>;
	collectionIds?: Array<string>;
	catalogIds?: Array<string>;
	priceMinCents?: number | null;
	priceMaxCents?: number | null;
}
export enum CreatePromoRuleRequestConditionsEligibleModeEnum {
	All = 'all',
	Selection = 'selection'
}
export function CreatePromoRuleRequestConditionsEligibleFromJSON(json: any): CreatePromoRuleRequestConditionsEligible {
	return CreatePromoRuleRequestConditionsEligibleFromJSONTyped(json, false);
}
export function CreatePromoRuleRequestConditionsEligibleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequestConditionsEligible {
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'categories': json['categories'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'brands': json['brands'] ?? undefined,
		'conditions': json['conditions'] ?? undefined,
		'collectionIds': json['collectionIds'] ?? undefined,
		'catalogIds': json['catalogIds'] ?? undefined,
		'priceMinCents': json['priceMinCents'] ?? undefined,
		'priceMaxCents': json['priceMaxCents'] ?? undefined,
	};
}
export function CreatePromoRuleRequestConditionsEligibleToJSON(value?: CreatePromoRuleRequestConditionsEligible | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'listingIds': value.listingIds,
		'categories': value.categories,
		'tags': value.tags,
		'brands': value.brands,
		'conditions': value.conditions,
		'collectionIds': value.collectionIds,
		'catalogIds': value.catalogIds,
		'priceMinCents': value.priceMinCents,
		'priceMaxCents': value.priceMaxCents,
	};
}
