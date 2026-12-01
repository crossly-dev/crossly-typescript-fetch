import { ListAutomaticDiscountsItemChannelsItem, ListAutomaticDiscountsItemChannelsItemFromJSON, ListAutomaticDiscountsItemChannelsItemToJSON } from './ListAutomaticDiscountsItemChannelsItem.ts';
import { ListAutomaticDiscountsItemExclusions, ListAutomaticDiscountsItemExclusionsFromJSON, ListAutomaticDiscountsItemExclusionsToJSON } from './ListAutomaticDiscountsItemExclusions.ts';
import { ListAutomaticDiscountsItemSchedule, ListAutomaticDiscountsItemScheduleFromJSON, ListAutomaticDiscountsItemScheduleToJSON } from './ListAutomaticDiscountsItemSchedule.ts';
import { ListAutomaticDiscountsItemStacking, ListAutomaticDiscountsItemStackingFromJSON, ListAutomaticDiscountsItemStackingToJSON } from './ListAutomaticDiscountsItemStacking.ts';
import { ListPromoRulesItemConditionsEligible, ListPromoRulesItemConditionsEligibleFromJSON, ListPromoRulesItemConditionsEligibleToJSON } from '../promo/ListPromoRulesItemConditionsEligible.ts';
import { MinQtyPercentBps, MinQtyPercentBpsFromJSON, MinQtyPercentBpsToJSON } from '../common/MinQtyPercentBps.ts';
export interface ListAutomaticDiscountsItem {
	id: string;
	name: string;
	kind: ListAutomaticDiscountsItemKindEnum;
	tiers: Array<MinQtyPercentBps>;
	appliesTo: ListPromoRulesItemConditionsEligible;
	exclusions: ListAutomaticDiscountsItemExclusions;
	channels: Array<ListAutomaticDiscountsItemChannelsItem>;
	schedule: ListAutomaticDiscountsItemSchedule;
	stacking: ListAutomaticDiscountsItemStacking;
	active: boolean;
	createdAt: string;
	updatedAt: string;
}
export enum ListAutomaticDiscountsItemKindEnum {
	Quantity = 'quantity',
	Mix = 'mix'
}
export function ListAutomaticDiscountsItemFromJSON(json: any): ListAutomaticDiscountsItem {
	return ListAutomaticDiscountsItemFromJSONTyped(json, false);
}
export function ListAutomaticDiscountsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'kind': json['kind'],
		'tiers': ((json['tiers'] as Array<any>).map(MinQtyPercentBpsFromJSON)),
		'appliesTo': ListPromoRulesItemConditionsEligibleFromJSON(json['appliesTo']),
		'exclusions': ListAutomaticDiscountsItemExclusionsFromJSON(json['exclusions']),
		'channels': ((json['channels'] as Array<any>).map(ListAutomaticDiscountsItemChannelsItemFromJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleFromJSON(json['schedule']),
		'stacking': ListAutomaticDiscountsItemStackingFromJSON(json['stacking']),
		'active': json['active'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListAutomaticDiscountsItemToJSON(value?: ListAutomaticDiscountsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'kind': value.kind,
		'tiers': ((value.tiers as Array<any>).map(MinQtyPercentBpsToJSON)),
		'appliesTo': ListPromoRulesItemConditionsEligibleToJSON(value.appliesTo),
		'exclusions': ListAutomaticDiscountsItemExclusionsToJSON(value.exclusions),
		'channels': ((value.channels as Array<any>).map(ListAutomaticDiscountsItemChannelsItemToJSON)),
		'schedule': ListAutomaticDiscountsItemScheduleToJSON(value.schedule),
		'stacking': ListAutomaticDiscountsItemStackingToJSON(value.stacking),
		'active': value.active,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
