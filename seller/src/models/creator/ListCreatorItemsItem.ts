import { ListCreatorCreationsItemEarnings, ListCreatorCreationsItemEarningsFromJSON, ListCreatorCreationsItemEarningsToJSON } from './ListCreatorCreationsItemEarnings.ts';
export interface ListCreatorItemsItem {
	kind: ListCreatorItemsItemKindEnum;
	id: string;
	name: string;
	status: ListCreatorItemsItemStatusEnum;
	/** How it is priced: cash (cents), cosm (base units), or not sold directly. */
	rail?: ListCreatorItemsItemRailEnum;
	priceCents?: number | null;
	priceBaseUnits?: string | null;
	previewImageUrl?: string | null;
	/** The latest reviewer note the creator should read, if any. */
	reviewNote?: string | null;
	createdAt: string;
	/** What it has earned, from the earnings view, per unit. */
	earnings: Array<ListCreatorCreationsItemEarnings>;
	/** The buyer-side catalogue id when it differs from `id` (a template wearable's on-sale colourway). */
	listingId?: string | null;
}
export enum ListCreatorItemsItemKindEnum {
	Wearable = 'wearable',
	Model = 'model',
	Decor = 'decor',
	Interactive = 'interactive',
	ClassicGame = 'classic_game',
	CardGame = 'card_game',
	PhysicalRun = 'physical_run'
}/**
*/
export enum ListCreatorItemsItemStatusEnum {
	Draft = 'draft',
	Live = 'live',
	InReview = 'in_review',
	ChangesRequested = 'changes_requested',
	Rejected = 'rejected',
	Retired = 'retired'
}/**
*/
export enum ListCreatorItemsItemRailEnum {
	Cash = 'cash',
	Cosm = 'cosm'
}
export function ListCreatorItemsItemFromJSON(json: any): ListCreatorItemsItem {
	return ListCreatorItemsItemFromJSONTyped(json, false);
}
export function ListCreatorItemsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemsItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
		'name': json['name'],
		'status': json['status'],
		'rail': json['rail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'priceBaseUnits': json['priceBaseUnits'] ?? undefined,
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'createdAt': json['createdAt'],
		'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
		'listingId': json['listingId'] ?? undefined,
	};
}
export function ListCreatorItemsItemToJSON(value?: ListCreatorItemsItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
		'name': value.name,
		'status': value.status,
		'rail': value.rail,
		'priceCents': value.priceCents,
		'priceBaseUnits': value.priceBaseUnits,
		'previewImageUrl': value.previewImageUrl,
		'reviewNote': value.reviewNote,
		'createdAt': value.createdAt,
		'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
		'listingId': value.listingId,
	};
}
