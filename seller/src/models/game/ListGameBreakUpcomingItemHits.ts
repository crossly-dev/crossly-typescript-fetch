export interface ListGameBreakUpcomingItemHits {
	id: string;
	breakId: string;
	spotId: string;
	spot: string;
	title: string;
	imageUrl?: string | null;
	buyer?: string | null;
	at: string;
}
export function ListGameBreakUpcomingItemHitsFromJSON(json: any): ListGameBreakUpcomingItemHits {
	return ListGameBreakUpcomingItemHitsFromJSONTyped(json, false);
}
export function ListGameBreakUpcomingItemHitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameBreakUpcomingItemHits {
	if (json == null) return json;
	return {
		'id': json['id'],
		'breakId': json['breakId'],
		'spotId': json['spotId'],
		'spot': json['spot'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'buyer': json['buyer'] ?? undefined,
		'at': json['at'],
	};
}
export function ListGameBreakUpcomingItemHitsToJSON(value?: ListGameBreakUpcomingItemHits | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'breakId': value.breakId,
		'spotId': value.spotId,
		'spot': value.spot,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'buyer': value.buyer,
		'at': value.at,
	};
}
