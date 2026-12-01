export interface ListWorldFollowingRoomsItem {
	sceneId: string;
	name: string;
	publicSlug?: string | null;
	categorySlug?: string | null;
	ownerId: string;
	ownerName?: string | null;
	updatedAt: Date;
}
export function ListWorldFollowingRoomsItemFromJSON(json: any): ListWorldFollowingRoomsItem {
	return ListWorldFollowingRoomsItemFromJSONTyped(json, false);
}
export function ListWorldFollowingRoomsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldFollowingRoomsItem {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'name': json['name'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'ownerId': json['ownerId'],
		'ownerName': json['ownerName'] ?? undefined,
		'updatedAt': (new Date(json['updatedAt'])),
	};
}
export function ListWorldFollowingRoomsItemToJSON(value?: ListWorldFollowingRoomsItem | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'name': value.name,
		'publicSlug': value.publicSlug,
		'categorySlug': value.categorySlug,
		'ownerId': value.ownerId,
		'ownerName': value.ownerName,
		'updatedAt': (value.updatedAt.toISOString()),
	};
}
