export interface UpdateWorldExperiencePublishRequestDetails {
	name?: string;
	description?: string;
	genre?: string;
	tags?: Array<string>;
	maxPlayers?: number;
	devices?: Array<string>;
	iconUrl?: string | null;
	notes?: string;
}
export function UpdateWorldExperiencePublishRequestDetailsFromJSON(json: any): UpdateWorldExperiencePublishRequestDetails {
	return UpdateWorldExperiencePublishRequestDetailsFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePublishRequestDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePublishRequestDetails {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'genre': json['genre'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'maxPlayers': json['maxPlayers'] ?? undefined,
		'devices': json['devices'] ?? undefined,
		'iconUrl': json['iconUrl'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function UpdateWorldExperiencePublishRequestDetailsToJSON(value?: UpdateWorldExperiencePublishRequestDetails | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'genre': value.genre,
		'tags': value.tags,
		'maxPlayers': value.maxPlayers,
		'devices': value.devices,
		'iconUrl': value.iconUrl,
		'notes': value.notes,
	};
}
