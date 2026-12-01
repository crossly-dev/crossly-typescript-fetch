import { ListListingDelistOutcomesItemOutcomes, ListListingDelistOutcomesItemOutcomesFromJSON, ListListingDelistOutcomesItemOutcomesToJSON } from './ListListingDelistOutcomesItemOutcomes.ts';
export interface ListListingDelistOutcomesItem {
	saleId: string;
	listingId: string;
	listingTitle?: string | null;
	listingImage?: string | null;
	/** The marketplace the item sold on. */
	soldOn: string;
	detectedAt: string;
	qtySold: number;
	/** Units the listing could still fill after the sale; null when it was not recorded. */
	qtyRemaining?: number | null;
	outcomes: Array<ListListingDelistOutcomesItemOutcomes>;
}
export function ListListingDelistOutcomesItemFromJSON(json: any): ListListingDelistOutcomesItem {
	return ListListingDelistOutcomesItemFromJSONTyped(json, false);
}
export function ListListingDelistOutcomesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingDelistOutcomesItem {
	if (json == null) return json;
	return {
		'saleId': json['saleId'],
		'listingId': json['listingId'],
		'listingTitle': json['listingTitle'] ?? undefined,
		'listingImage': json['listingImage'] ?? undefined,
		'soldOn': json['soldOn'],
		'detectedAt': json['detectedAt'],
		'qtySold': json['qtySold'],
		'qtyRemaining': json['qtyRemaining'] ?? undefined,
		'outcomes': ((json['outcomes'] as Array<any>).map(ListListingDelistOutcomesItemOutcomesFromJSON)),
	};
}
export function ListListingDelistOutcomesItemToJSON(value?: ListListingDelistOutcomesItem | null): any {
	if (value == null) return value;
	return {
		'saleId': value.saleId,
		'listingId': value.listingId,
		'listingTitle': value.listingTitle,
		'listingImage': value.listingImage,
		'soldOn': value.soldOn,
		'detectedAt': value.detectedAt,
		'qtySold': value.qtySold,
		'qtyRemaining': value.qtyRemaining,
		'outcomes': ((value.outcomes as Array<any>).map(ListListingDelistOutcomesItemOutcomesToJSON)),
	};
}
