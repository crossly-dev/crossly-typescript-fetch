export interface ListListingScheduledItem {
	/** `publish:<listingId>` or `action:<actionId>`: unique within the queue. */
	key: string;
	listingId: string;
	title?: string | null;
	imageUrl?: string | null;
	/** The listing's own status (draft, active...). */
	listingStatus: string;
	verb: ListListingScheduledItemVerbEnum;
	/** null = every marketplace the listing is live on when it fires (delist / relist). */
	platforms?: Array<string> | null;
	runAt: string;
	/** The scheduled_actions row; null for a publish. */
	actionId?: string | null;
}
export enum ListListingScheduledItemVerbEnum {
	Relist = 'relist',
	Delist = 'delist',
	Publish = 'publish'
}
export function ListListingScheduledItemFromJSON(json: any): ListListingScheduledItem {
	return ListListingScheduledItemFromJSONTyped(json, false);
}
export function ListListingScheduledItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingScheduledItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'listingStatus': json['listingStatus'],
		'verb': json['verb'],
		'platforms': json['platforms'] ?? undefined,
		'runAt': json['runAt'],
		'actionId': json['actionId'] ?? undefined,
	};
}
export function ListListingScheduledItemToJSON(value?: ListListingScheduledItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'listingId': value.listingId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'listingStatus': value.listingStatus,
		'verb': value.verb,
		'platforms': value.platforms,
		'runAt': value.runAt,
		'actionId': value.actionId,
	};
}
