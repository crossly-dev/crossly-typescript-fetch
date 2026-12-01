export interface UpdateWorldExperienceBadgeRequest {
	name?: string;
	description?: string;
	iconSha256?: string | null;
	enabled?: boolean;
}
export function UpdateWorldExperienceBadgeRequestFromJSON(json: any): UpdateWorldExperienceBadgeRequest {
	return UpdateWorldExperienceBadgeRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceBadgeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceBadgeRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'iconSha256': json['iconSha256'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function UpdateWorldExperienceBadgeRequestToJSON(value?: UpdateWorldExperienceBadgeRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'iconSha256': value.iconSha256,
		'enabled': value.enabled,
	};
}
