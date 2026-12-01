import { exists } from '../../runtime.ts';
import { CreateOfferRuleRequestConfigBands, CreateOfferRuleRequestConfigBandsFromJSON, CreateOfferRuleRequestConfigBandsToJSON } from './CreateOfferRuleRequestConfigBands.ts';
import { CreateOfferRuleRequestConfigExclusions, CreateOfferRuleRequestConfigExclusionsFromJSON, CreateOfferRuleRequestConfigExclusionsToJSON } from './CreateOfferRuleRequestConfigExclusions.ts';
import { CreateOfferRuleRequestConfigFollowUps, CreateOfferRuleRequestConfigFollowUpsFromJSON, CreateOfferRuleRequestConfigFollowUpsToJSON } from './CreateOfferRuleRequestConfigFollowUps.ts';
export interface CreateOfferRuleRequestConfig {
	bands: Array<CreateOfferRuleRequestConfigBands>;
	basis?: CreateOfferRuleRequestConfigBasisEnum;
	exclusions?: CreateOfferRuleRequestConfigExclusions;
	delayMinutes?: number;
	followUps?: Array<CreateOfferRuleRequestConfigFollowUps>;
	/** Likers only: discounted shipping on the offer, where the platform lets the seller cover it. */
	shippingFree?: boolean;
}
export enum CreateOfferRuleRequestConfigBasisEnum {
	Current = 'current',
	Original = 'original'
}
export function CreateOfferRuleRequestConfigFromJSON(json: any): CreateOfferRuleRequestConfig {
	return CreateOfferRuleRequestConfigFromJSONTyped(json, false);
}
export function CreateOfferRuleRequestConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleRequestConfig {
	if (json == null) return json;
	return {
		'bands': ((json['bands'] as Array<any>).map(CreateOfferRuleRequestConfigBandsFromJSON)),
		'basis': json['basis'] ?? undefined,
		'exclusions': !exists(json, 'exclusions') ? undefined : CreateOfferRuleRequestConfigExclusionsFromJSON(json['exclusions']),
		'delayMinutes': json['delayMinutes'] ?? undefined,
		'followUps': !exists(json, 'followUps') ? undefined : ((json['followUps'] as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsFromJSON)),
		'shippingFree': json['shippingFree'] ?? undefined,
	};
}
export function CreateOfferRuleRequestConfigToJSON(value?: CreateOfferRuleRequestConfig | null): any {
	if (value == null) return value;
	return {
		'bands': ((value.bands as Array<any>).map(CreateOfferRuleRequestConfigBandsToJSON)),
		'basis': value.basis,
		'exclusions': CreateOfferRuleRequestConfigExclusionsToJSON(value.exclusions),
		'delayMinutes': value.delayMinutes,
		'followUps': value.followUps === undefined ? undefined : ((value.followUps as Array<any>).map(CreateOfferRuleRequestConfigFollowUpsToJSON)),
		'shippingFree': value.shippingFree,
	};
}
