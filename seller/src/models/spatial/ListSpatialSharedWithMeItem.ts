export interface ListSpatialSharedWithMeItem {
	sceneId: string;
	name: string;
	kind: string;
	publicSlug?: string | null;
	ownerId: string;
	role: string;
}
export function ListSpatialSharedWithMeItemFromJSON(json: any): ListSpatialSharedWithMeItem {
	return ListSpatialSharedWithMeItemFromJSONTyped(json, false);
}
export function ListSpatialSharedWithMeItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialSharedWithMeItem {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'name': json['name'],
		'kind': json['kind'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'ownerId': json['ownerId'],
		'role': json['role'],
	};
}
export function ListSpatialSharedWithMeItemToJSON(value?: ListSpatialSharedWithMeItem | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'name': value.name,
		'kind': value.kind,
		'publicSlug': value.publicSlug,
		'ownerId': value.ownerId,
		'role': value.role,
	};
}
