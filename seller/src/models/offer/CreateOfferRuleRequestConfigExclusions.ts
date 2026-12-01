import { exists } from '../../runtime.ts';
import { CreateOfferRuleRequestConfigExclusionsConditionsItem, CreateOfferRuleRequestConfigExclusionsConditionsItemFromJSON, CreateOfferRuleRequestConfigExclusionsConditionsItemToJSON } from './CreateOfferRuleRequestConfigExclusionsConditionsItem.ts';
export interface CreateOfferRuleRequestConfigExclusions {
	conditions?: Array<CreateOfferRuleRequestConfigExclusionsConditionsItem>;
	/** Category names (the listing's categoryName), case-insensitive. */
	categories?: Array<string>;
	/** Item labels, case-insensitive. */
	labels?: Array<string>;
	/** Never offer on a listing that went live less than this many hours ago. */
	listedWithinHours?: number | null;
	skuContains?: Array<string>;
	titleContains?: Array<string>;
}
export function CreateOfferRuleRequestConfigExclusionsFromJSON(json: any): CreateOfferRuleRequestConfigExclusions {
	return CreateOfferRuleRequestConfigExclusionsFromJSONTyped(json, false);
}
export function CreateOfferRuleRequestConfigExclusionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfigExclusions {
	if (json == null) return json;
	return {
		'conditions': !exists(json, 'conditions') ? undefined : ((json['conditions'] as Array<any>).map(CreateOfferRuleRequestConfigExclusionsConditionsItemFromJSON)),
		'categories': json['categories'] ?? undefined,
		'labels': json['labels'] ?? undefined,
		'listedWithinHours': json['listedWithinHours'] ?? undefined,
		'skuContains': json['skuContains'] ?? undefined,
		'titleContains': json['titleContains'] ?? undefined,
	};
}
export function CreateOfferRuleRequestConfigExclusionsToJSON(value?: CreateOfferRuleRequestConfigExclusions | null): any {
	if (value == null) return value;
	return {
		'conditions': value.conditions === undefined ? undefined : ((value.conditions as Array<any>).map(CreateOfferRuleRequestConfigExclusionsConditionsItemToJSON)),
		'categories': value.categories,
		'labels': value.labels,
		'listedWithinHours': value.listedWithinHours,
		'skuContains': value.skuContains,
		'titleContains': value.titleContains,
	};
}
