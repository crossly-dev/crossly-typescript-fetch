export interface ListGameBreakUpcomingItemSpots {
	id: string;
	label: string;
	taken: boolean;
	buyer?: string | null;
}
export function ListGameBreakUpcomingItemSpotsFromJSON(json: any): ListGameBreakUpcomingItemSpots {
	return ListGameBreakUpcomingItemSpotsFromJSONTyped(json, false);
}
export function ListGameBreakUpcomingItemSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameBreakUpcomingItemSpots {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'taken': json['taken'],
		'buyer': json['buyer'] ?? undefined,
	};
}
export function ListGameBreakUpcomingItemSpotsToJSON(value?: ListGameBreakUpcomingItemSpots | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'taken': value.taken,
		'buyer': value.buyer,
	};
}
