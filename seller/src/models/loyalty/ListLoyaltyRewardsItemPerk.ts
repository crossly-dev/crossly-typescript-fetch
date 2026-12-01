import { exists } from '../../runtime.ts';
import { ListLoyaltyRewardsItemPerkOneOfScope, ListLoyaltyRewardsItemPerkOneOfScopeFromJSON, ListLoyaltyRewardsItemPerkOneOfScopeToJSON } from './ListLoyaltyRewardsItemPerkOneOfScope.ts';
/** What the buyer gets: a typed perk. A price perk (percent_off, amount_off, free_shipping) is a single-use code. */
export interface ListLoyaltyRewardsItemPerk {
	type: string;
	percentBps?: number | null;
	id: string;
	scope?: ListLoyaltyRewardsItemPerkOneOfScope | null;
	amountCents?: number | null;
	minSubtotalCents?: number;
	hours?: number;
	listingIds?: Array<string>;
	tag?: string | null;
	catalogId?: string | null;
	groupId?: string | null;
	collectionId?: string;
	quantity?: number;
	multiplierBps?: number;
	cents?: number;
	cadence?: ListLoyaltyRewardsItemPerkCadenceEnum;
	validDays?: number;
	windowDays?: number;
	depositBps?: number;
	weeks?: number;
	minutes?: number;
	itemId?: string;
	eventId?: string;
	bonusBps?: number;
	days?: number;
}
export enum ListLoyaltyRewardsItemPerkCadenceEnum {
	Monthly = 'monthly',
	Once = 'once'
}
export function ListLoyaltyRewardsItemPerkFromJSON(json: any): ListLoyaltyRewardsItemPerk {
	return ListLoyaltyRewardsItemPerkFromJSONTyped(json, false);
}
export function ListLoyaltyRewardsItemPerkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyRewardsItemPerk {
	if (json == null) return json;
	return {
		'type': json['type'],
		'percentBps': json['percentBps'] ?? undefined,
		'id': json['id'],
		'scope': !exists(json, 'scope') ? undefined : ListLoyaltyRewardsItemPerkOneOfScopeFromJSON(json['scope']),
		'amountCents': json['amountCents'] ?? undefined,
		'minSubtotalCents': json['minSubtotalCents'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'tag': json['tag'] ?? undefined,
		'catalogId': json['catalogId'] ?? undefined,
		'groupId': json['groupId'] ?? undefined,
		'collectionId': json['collectionId'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'multiplierBps': json['multiplierBps'] ?? undefined,
		'cents': json['cents'] ?? undefined,
		'cadence': json['cadence'] ?? undefined,
		'validDays': json['validDays'] ?? undefined,
		'windowDays': json['windowDays'] ?? undefined,
		'depositBps': json['depositBps'] ?? undefined,
		'weeks': json['weeks'] ?? undefined,
		'minutes': json['minutes'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
		'eventId': json['eventId'] ?? undefined,
		'bonusBps': json['bonusBps'] ?? undefined,
		'days': json['days'] ?? undefined,
	};
}
export function ListLoyaltyRewardsItemPerkToJSON(value?: ListLoyaltyRewardsItemPerk | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'percentBps': value.percentBps,
		'id': value.id,
		'scope': ListLoyaltyRewardsItemPerkOneOfScopeToJSON(value.scope),
		'amountCents': value.amountCents,
		'minSubtotalCents': value.minSubtotalCents,
		'hours': value.hours,
		'listingIds': value.listingIds,
		'tag': value.tag,
		'catalogId': value.catalogId,
		'groupId': value.groupId,
		'collectionId': value.collectionId,
		'quantity': value.quantity,
		'multiplierBps': value.multiplierBps,
		'cents': value.cents,
		'cadence': value.cadence,
		'validDays': value.validDays,
		'windowDays': value.windowDays,
		'depositBps': value.depositBps,
		'weeks': value.weeks,
		'minutes': value.minutes,
		'itemId': value.itemId,
		'eventId': value.eventId,
		'bonusBps': value.bonusBps,
		'days': value.days,
	};
}
