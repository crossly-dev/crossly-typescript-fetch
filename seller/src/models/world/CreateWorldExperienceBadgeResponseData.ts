export interface CreateWorldExperienceBadgeResponseData {
	id: string;
	experienceId: string;
	name: string;
	description: string;
	/** The approved icon (same-origin path), else null. */
	iconUrl?: string | null;
	iconState: CreateWorldExperienceBadgeResponseDataIconStateEnum;
	/** Why an icon was rejected (creator views only). */
	iconNote?: string | null;
	/** Creator views: a short-lived signed path to the icon while it waits for review. */
	iconPreviewUrl?: string | null;
	enabled: boolean;
	awardedCount: number;
	createdAt: string;
	updatedAt: string;
}
export enum CreateWorldExperienceBadgeResponseDataIconStateEnum {
	Pending = 'pending',
	None = 'none',
	Rejected = 'rejected',
	Approved = 'approved'
}
export function CreateWorldExperienceBadgeResponseDataFromJSON(json: any): CreateWorldExperienceBadgeResponseData {
	return CreateWorldExperienceBadgeResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBadgeResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'experienceId': json['experienceId'],
		'name': json['name'],
		'description': json['description'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'iconState': json['iconState'],
		'iconNote': json['iconNote'] ?? undefined,
		'iconPreviewUrl': json['iconPreviewUrl'] ?? undefined,
		'enabled': json['enabled'],
		'awardedCount': json['awardedCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateWorldExperienceBadgeResponseDataToJSON(value?: CreateWorldExperienceBadgeResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'experienceId': value.experienceId,
		'name': value.name,
		'description': value.description,
		'iconUrl': value.iconUrl,
		'iconState': value.iconState,
		'iconNote': value.iconNote,
		'iconPreviewUrl': value.iconPreviewUrl,
		'enabled': value.enabled,
		'awardedCount': value.awardedCount,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
