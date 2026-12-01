import { GetDiscountHolderResponseDataChannelsItem, GetDiscountHolderResponseDataChannelsItemFromJSON, GetDiscountHolderResponseDataChannelsItemToJSON } from './GetDiscountHolderResponseDataChannelsItem.ts';
import { GetDiscountHolderResponseDataUsage, GetDiscountHolderResponseDataUsageFromJSON, GetDiscountHolderResponseDataUsageToJSON } from './GetDiscountHolderResponseDataUsage.ts';
import { ListAutomaticDiscountsItemExclusions, ListAutomaticDiscountsItemExclusionsFromJSON, ListAutomaticDiscountsItemExclusionsToJSON } from '../automatic/ListAutomaticDiscountsItemExclusions.ts';
import { ListAutomaticDiscountsItemSchedule, ListAutomaticDiscountsItemScheduleFromJSON, ListAutomaticDiscountsItemScheduleToJSON } from '../automatic/ListAutomaticDiscountsItemSchedule.ts';
import { ListAutomaticDiscountsItemStacking, ListAutomaticDiscountsItemStackingFromJSON, ListAutomaticDiscountsItemStackingToJSON } from '../automatic/ListAutomaticDiscountsItemStacking.ts';
import { ListDiscountHoldersItemHolder, ListDiscountHoldersItemHolderFromJSON, ListDiscountHoldersItemHolderToJSON } from './ListDiscountHoldersItemHolder.ts';
import { ListDiscountHoldersItemLimits, ListDiscountHoldersItemLimitsFromJSON, ListDiscountHoldersItemLimitsToJSON } from './ListDiscountHoldersItemLimits.ts';
import { ListPromoRulesItemConditionsEligible, ListPromoRulesItemConditionsEligibleFromJSON, ListPromoRulesItemConditionsEligibleToJSON } from '../promo/ListPromoRulesItemConditionsEligible.ts';
export interface GetDiscountHolderResponseData {
	id: string;
	storefrontId?: string | null;
	name: string;
	kind: string;
	holder: ListDiscountHoldersItemHolder;
	percentBps: number;
	appliesTo: ListPromoRulesItemConditionsEligible;
	exclusions: ListAutomaticDiscountsItemExclusions;
	channels: Array<GetDiscountHolderResponseDataChannelsItem>;
	schedule: ListAutomaticDiscountsItemSchedule;
	stacking: ListAutomaticDiscountsItemStacking;
	limits: ListDiscountHoldersItemLimits;
	active: boolean;
	createdAt: string;
	updatedAt: string;
	usage: GetDiscountHolderResponseDataUsage;
}
export function GetDiscountHolderResponseDataFromJSON(json: any): GetDiscountHolderResponseData {
	return GetDiscountHolderResponseDataFromJSONTyped(json, false);
}
export function GetDiscountHolderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'name': json['name'],
		'kind': json['kind'],
		'holder': ListDiscountHoldersItemHolderFromJSON(json['holder']),
		'percentBps': json['percentBps'],
		'appliesTo': ListPromoRulesItemConditionsEligibleFromJSON(json['appliesTo']),
		'exclusions': ListAutomaticDiscountsItemExclusionsFromJSON(json['exclusions']),
		'channels': ((json['channels'] as Array<any>).map(GetDiscountHolderResponseDataChannelsItemFromJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleFromJSON(json['schedule']),
		'stacking': ListAutomaticDiscountsItemStackingFromJSON(json['stacking']),
		'limits': ListDiscountHoldersItemLimitsFromJSON(json['limits']),
		'active': json['active'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'usage': GetDiscountHolderResponseDataUsageFromJSON(json['usage']),
	};
}
export function GetDiscountHolderResponseDataToJSON(value?: GetDiscountHolderResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'name': value.name,
		'kind': value.kind,
		'holder': ListDiscountHoldersItemHolderToJSON(value.holder),
		'percentBps': value.percentBps,
		'appliesTo': ListPromoRulesItemConditionsEligibleToJSON(value.appliesTo),
		'exclusions': ListAutomaticDiscountsItemExclusionsToJSON(value.exclusions),
		'channels': ((value.channels as Array<any>).map(GetDiscountHolderResponseDataChannelsItemToJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleToJSON(value.schedule),
		'stacking': ListAutomaticDiscountsItemStackingToJSON(value.stacking),
		'limits': ListDiscountHoldersItemLimitsToJSON(value.limits),
		'active': value.active,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'usage': GetDiscountHolderResponseDataUsageToJSON(value.usage),
	};
}
