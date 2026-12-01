import { CreateOfferRuleRequestConfigFollowUps, CreateOfferRuleRequestConfigFollowUpsFromJSON, CreateOfferRuleRequestConfigFollowUpsToJSON } from './CreateOfferRuleRequestConfigFollowUps.ts';
import { CreateOfferRuleResponseDataConfigExclusions, CreateOfferRuleResponseDataConfigExclusionsFromJSON, CreateOfferRuleResponseDataConfigExclusionsToJSON } from './CreateOfferRuleResponseDataConfigExclusions.ts';
import { ListOfferRulesItemConfigBands, ListOfferRulesItemConfigBandsFromJSON, ListOfferRulesItemConfigBandsToJSON } from './ListOfferRulesItemConfigBands.ts';
export interface ListOfferRulesItemConfig {
	bands: Array<ListOfferRulesItemConfigBands>;
	basis: ListOfferRulesItemConfigBasisEnum;
	exclusions: CreateOfferRuleResponseDataConfigExclusions;
	delayMinutes: number;
	followUps: Array<CreateOfferRuleRequestConfigFollowUps>;
	/** Likers only: discounted shipping on the offer, where the platform lets the seller cover it. */
	shippingFree: boolean;
}
export enum ListOfferRulesItemConfigBasisEnum {
	Current = 'current',
	Original = 'original'
}
export function ListOfferRulesItemConfigFromJSON(json: any): ListOfferRulesItemConfig {
	return ListOfferRulesItemConfigFromJSONTyped(json, false);
}
export function ListOfferRulesItemConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRulesItemConfig {
	if (json == null) return json;
	return {
		'bands': ((json['bands'] as Array<any>).map(ListOfferRulesItemConfigBandsFromJSON)),
		'basis': json['basis'],
		'exclusions': CreateOfferRuleResponseDataConfigExclusionsFromJSON(json['exclusions']),
		'delayMinutes': json['delayMinutes'],
		'followUps': ((json['followUps'] as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsFromJSON)),
		'shippingFree': json['shippingFree'],
	};
}
export function ListOfferRulesItemConfigToJSON(value?: ListOfferRulesItemConfig | null): any {
	if (value == null) return value;
	return {
		'bands': ((value.bands as Array<any>).map(ListOfferRulesItemConfigBandsToJSON)),
		'basis': value.basis,
		'exclusions': CreateOfferRuleResponseDataConfigExclusionsToJSON(value.exclusions),
		'delayMinutes': value.delayMinutes,
		'followUps': ((value.followUps as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsToJSON)),
		'shippingFree': value.shippingFree,
	};
}
