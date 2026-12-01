import { exists } from '../../runtime.ts';
export interface ListRepriceEventsItem {
	id: string;
	createdAt: Date;
	userId: string;
	platform?: string | null;
	listingId?: string | null;
	platformListingId?: string | null;
	reason: string;
	ruleId?: string | null;
	floorCents?: number | null;
	decidedAt?: Date | null;
	strategy: string;
	newPriceCents?: number | null;
	approval?: string | null;
	oldPriceCents?: number | null;
	changed: boolean;
	floorWasNet: boolean;
}
export function ListRepriceEventsItemFromJSON(json: any): ListRepriceEventsItem {
	return ListRepriceEventsItemFromJSONTyped(json, false);
}
export function ListRepriceEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRepriceEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'platform': json['platform'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'reason': json['reason'],
		'ruleId': json['ruleId'] ?? undefined,
		'floorCents': json['floorCents'] ?? undefined,
		'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
		'strategy': json['strategy'],
		'newPriceCents': json['newPriceCents'] ?? undefined,
		'approval': json['approval'] ?? undefined,
		'oldPriceCents': json['oldPriceCents'] ?? undefined,
		'changed': json['changed'],
		'floorWasNet': json['floorWasNet'],
	};
}
export function ListRepriceEventsItemToJSON(value?: ListRepriceEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'platform': value.platform,
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'reason': value.reason,
		'ruleId': value.ruleId,
		'floorCents': value.floorCents,
		'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
		'strategy': value.strategy,
		'newPriceCents': value.newPriceCents,
		'approval': value.approval,
		'oldPriceCents': value.oldPriceCents,
		'changed': value.changed,
		'floorWasNet': value.floorWasNet,
	};
}
