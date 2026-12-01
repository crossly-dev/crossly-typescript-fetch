export interface ListStreetDropsItem {
	id: string;
	title: string;
	status: ListStreetDropsItemStatusEnum;
	opensLineAt: string;
	releaseAt: string;
	units: number;
	entries: number;
	/** Exactly one is set: the seller's plot, or their stall standing now. */
	plotIndex?: number | null;
	stallSpotIndex?: number | null;
	imageUrl?: string | null;
}
export enum ListStreetDropsItemStatusEnum {
	Cancelled = 'cancelled',
	Scheduled = 'scheduled',
	Closed = 'closed',
	LineOpen = 'line_open',
	Released = 'released'
}
export function ListStreetDropsItemFromJSON(json: any): ListStreetDropsItem {
	return ListStreetDropsItemFromJSONTyped(json, false);
}
export function ListStreetDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStreetDropsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'status': json['status'],
		'opensLineAt': json['opensLineAt'],
		'releaseAt': json['releaseAt'],
		'units': json['units'],
		'entries': json['entries'],
		'plotIndex': json['plotIndex'] ?? undefined,
		'stallSpotIndex': json['stallSpotIndex'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListStreetDropsItemToJSON(value?: ListStreetDropsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'status': value.status,
		'opensLineAt': value.opensLineAt,
		'releaseAt': value.releaseAt,
		'units': value.units,
		'entries': value.entries,
		'plotIndex': value.plotIndex,
		'stallSpotIndex': value.stallSpotIndex,
		'imageUrl': value.imageUrl,
	};
}
