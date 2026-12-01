export interface ListCustomChannelsItem {
	id: string;
	name: string;
	/** `#rrggbb`, or null for the neutral chip. */
	iconColor?: string | null;
	urlTemplate?: string | null;
	/** The platform key its listing rows and sales carry: `custom:<id>`. */
	platform: string;
	storefrontId: string;
	/** Listings of the store with a row on this channel (any status). */
	listingCount: number;
	createdAt: string;
	updatedAt: string;
}
export function ListCustomChannelsItemFromJSON(json: any): ListCustomChannelsItem {
	return ListCustomChannelsItemFromJSONTyped(json, false);
}
export function ListCustomChannelsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCustomChannelsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'iconColor': json['iconColor'] ?? undefined,
		'urlTemplate': json['urlTemplate'] ?? undefined,
		'platform': json['platform'],
		'storefrontId': json['storefrontId'],
		'listingCount': json['listingCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function ListCustomChannelsItemToJSON(value?: ListCustomChannelsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'iconColor': value.iconColor,
		'urlTemplate': value.urlTemplate,
		'platform': value.platform,
		'storefrontId': value.storefrontId,
		'listingCount': value.listingCount,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
