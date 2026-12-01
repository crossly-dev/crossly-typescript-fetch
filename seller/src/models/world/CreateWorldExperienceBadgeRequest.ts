export interface CreateWorldExperienceBadgeRequest {
	name: string;
	description?: string;
	iconSha256?: string | null;
	enabled?: boolean;
}
export function CreateWorldExperienceBadgeRequestFromJSON(json: any): CreateWorldExperienceBadgeRequest {
	return CreateWorldExperienceBadgeRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceBadgeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBadgeRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'iconSha256': json['iconSha256'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function CreateWorldExperienceBadgeRequestToJSON(value?: CreateWorldExperienceBadgeRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'iconSha256': value.iconSha256,
		'enabled': value.enabled,
	};
}
