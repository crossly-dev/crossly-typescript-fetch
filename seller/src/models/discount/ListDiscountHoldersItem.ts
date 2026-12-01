import { ListAutomaticDiscountsItemExclusions, ListAutomaticDiscountsItemExclusionsFromJSON, ListAutomaticDiscountsItemExclusionsToJSON } from '../automatic/ListAutomaticDiscountsItemExclusions.ts';
import { ListAutomaticDiscountsItemSchedule, ListAutomaticDiscountsItemScheduleFromJSON, ListAutomaticDiscountsItemScheduleToJSON } from '../automatic/ListAutomaticDiscountsItemSchedule.ts';
import { ListAutomaticDiscountsItemStacking, ListAutomaticDiscountsItemStackingFromJSON, ListAutomaticDiscountsItemStackingToJSON } from '../automatic/ListAutomaticDiscountsItemStacking.ts';
import { ListDiscountHoldersItemChannelsItem, ListDiscountHoldersItemChannelsItemFromJSON, ListDiscountHoldersItemChannelsItemToJSON } from './ListDiscountHoldersItemChannelsItem.ts';
import { ListDiscountHoldersItemHolder, ListDiscountHoldersItemHolderFromJSON, ListDiscountHoldersItemHolderToJSON } from './ListDiscountHoldersItemHolder.ts';
import { ListDiscountHoldersItemLimits, ListDiscountHoldersItemLimitsFromJSON, ListDiscountHoldersItemLimitsToJSON } from './ListDiscountHoldersItemLimits.ts';
import { ListPromoRulesItemConditionsEligible, ListPromoRulesItemConditionsEligibleFromJSON, ListPromoRulesItemConditionsEligibleToJSON } from '../promo/ListPromoRulesItemConditionsEligible.ts';
export interface ListDiscountHoldersItem {
	id: string;
	storefrontId?: string | null;
	name: string;
	kind: string;
	holder: ListDiscountHoldersItemHolder;
	percentBps: number;
	appliesTo: ListPromoRulesItemConditionsEligible;
	exclusions: ListAutomaticDiscountsItemExclusions;
	channels: Array<ListDiscountHoldersItemChannelsItem>;
	schedule: ListAutomaticDiscountsItemSchedule;
	stacking: ListAutomaticDiscountsItemStacking;
	limits: ListDiscountHoldersItemLimits;
	active: boolean;
	createdAt: string;
	updatedAt: string;
}
export function ListDiscountHoldersItemFromJSON(json: any): ListDiscountHoldersItem {
	return ListDiscountHoldersItemFromJSONTyped(json, false);
}
export function ListDiscountHoldersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItem {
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
		'channels': ((json['channels'] as Array<any>).map(ListDiscountHoldersItemChannelsItemFromJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleFromJSON(json['schedule']),
		'stacking': ListAutomaticDiscountsItemStackingFromJSON(json['stacking']),
		'limits': ListDiscountHoldersItemLimitsFromJSON(json['limits']),
		'active': json['active'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListDiscountHoldersItemToJSON(value?: ListDiscountHoldersItem | null): any {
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
		'channels': ((value.channels as Array<any>).map(ListDiscountHoldersItemChannelsItemToJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleToJSON(value.schedule),
		'stacking': ListAutomaticDiscountsItemStackingToJSON(value.stacking),
		'limits': ListDiscountHoldersItemLimitsToJSON(value.limits),
		'active': value.active,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
