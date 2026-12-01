export interface ListWorldMeNotificationOptInsItem {
	experienceId: string;
	name: string;
	iconUrl?: string | null;
	updatedAt: string;
}
export function ListWorldMeNotificationOptInsItemFromJSON(json: any): ListWorldMeNotificationOptInsItem {
	return ListWorldMeNotificationOptInsItemFromJSONTyped(json, false);
}
export function ListWorldMeNotificationOptInsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeNotificationOptInsItem {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'name': json['name'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'updatedAt': json['updatedAt'],
	};
}
export function ListWorldMeNotificationOptInsItemToJSON(value?: ListWorldMeNotificationOptInsItem | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'name': value.name,
		'iconUrl': value.iconUrl,
		'updatedAt': value.updatedAt,
	};
}
