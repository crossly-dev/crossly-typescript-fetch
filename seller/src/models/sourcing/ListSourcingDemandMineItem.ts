import { exists } from '../../runtime.ts';
export interface ListSourcingDemandMineItem {
	identifierValue: string;
	/** How many distinct shoppers looked, in the window. */
	lookers: number;
	/** How many of those looks Crossly could not answer at all. */
	misses: number;
	/** What the retailers were charging, median of what Scout saw. */
	medianRetailCents?: number | null;
	/** 'in_stock' — it is in their inventory. 'sold_before' — they have sold one. */
	relation: ListSourcingDemandMineItemRelationEnum;
	/** Their own row, for the link. */
	inventoryItemId?: string | null;
	title?: string | null;
	/** What they got for it last time, when they have sold one. */
	lastSoldCents?: number | null;
	lastSoldAt?: Date | null;
}
export enum ListSourcingDemandMineItemRelationEnum {
	InStock = 'in_stock',
	SoldBefore = 'sold_before'
}
export function ListSourcingDemandMineItemFromJSON(json: any): ListSourcingDemandMineItem {
	return ListSourcingDemandMineItemFromJSONTyped(json, false);
}
export function ListSourcingDemandMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourcingDemandMineItem {
	if (json == null) return json;
	return {
		'identifierValue': json['identifierValue'],
		'lookers': json['lookers'],
		'misses': json['misses'],
		'medianRetailCents': json['medianRetailCents'] ?? undefined,
		'relation': json['relation'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'title': json['title'] ?? undefined,
		'lastSoldCents': json['lastSoldCents'] ?? undefined,
		'lastSoldAt': !exists(json, 'lastSoldAt') ? undefined : (json['lastSoldAt'] === null ? null : new Date(json['lastSoldAt'])),
	};
}
export function ListSourcingDemandMineItemToJSON(value?: ListSourcingDemandMineItem | null): any {
	if (value == null) return value;
	return {
		'identifierValue': value.identifierValue,
		'lookers': value.lookers,
		'misses': value.misses,
		'medianRetailCents': value.medianRetailCents,
		'relation': value.relation,
		'inventoryItemId': value.inventoryItemId,
		'title': value.title,
		'lastSoldCents': value.lastSoldCents,
		'lastSoldAt': value.lastSoldAt === undefined ? undefined : (value.lastSoldAt === null ? null : value.lastSoldAt.toISOString()),
	};
}
