export interface CreateWorldExperiencePlaceStudioPublishRequestDetails {
	name?: string;
	description?: string;
	genre?: string;
	tags?: Array<string>;
	maxPlayers?: number;
	devices?: Array<string>;
}
export function CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishRequestDetails {
	return CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishRequestDetails {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'genre': json['genre'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'maxPlayers': json['maxPlayers'] ?? undefined,
		'devices': json['devices'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON(value?: CreateWorldExperiencePlaceStudioPublishRequestDetails | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'genre': value.genre,
		'tags': value.tags,
		'maxPlayers': value.maxPlayers,
		'devices': value.devices,
	};
}
