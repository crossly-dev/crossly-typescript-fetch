export interface CreateDiscountCodeRequestRulesBxgy {
	buyQty: number;
	getQty: number;
	/** `same`: the Y items come from the same eligible set; `chosen`: only the listings in getListingIds. */
	target?: CreateDiscountCodeRequestRulesBxgyTargetEnum;
	getListingIds?: Array<string>;
	reward?: CreateDiscountCodeRequestRulesBxgyRewardEnum;
	rewardBps?: number | null;
	/** How many times one order can use it (null = as often as the cart allows). */
	maxApplications?: number | null;
}
export enum CreateDiscountCodeRequestRulesBxgyTargetEnum {
	Same = 'same',
	Chosen = 'chosen'
}/**
*/
export enum CreateDiscountCodeRequestRulesBxgyRewardEnum {
	Free = 'free',
	Percent = 'percent'
}
export function CreateDiscountCodeRequestRulesBxgyFromJSON(json: any): CreateDiscountCodeRequestRulesBxgy {
	return CreateDiscountCodeRequestRulesBxgyFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesBxgyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesBxgy {
	if (json == null) return json;
	return {
		'buyQty': json['buyQty'],
		'getQty': json['getQty'],
		'target': json['target'] ?? undefined,
		'getListingIds': json['getListingIds'] ?? undefined,
		'reward': json['reward'] ?? undefined,
		'rewardBps': json['rewardBps'] ?? undefined,
		'maxApplications': json['maxApplications'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesBxgyToJSON(value?: CreateDiscountCodeRequestRulesBxgy | null): any {
	if (value == null) return value;
	return {
		'buyQty': value.buyQty,
		'getQty': value.getQty,
		'target': value.target,
		'getListingIds': value.getListingIds,
		'reward': value.reward,
		'rewardBps': value.rewardBps,
		'maxApplications': value.maxApplications,
	};
}
