export interface GetWorldExperienceNotificationOptInResponseData {
	experienceId: string;
	optedIn: boolean;
	source?: GetWorldExperienceNotificationOptInResponseDataSourceEnum;
	updatedAt?: string | null;
}
export enum GetWorldExperienceNotificationOptInResponseDataSourceEnum {
	Settings = 'settings',
	Detail = 'detail',
	Event = 'event',
	Game = 'game'
}
export function GetWorldExperienceNotificationOptInResponseDataFromJSON(json: any): GetWorldExperienceNotificationOptInResponseData {
	return GetWorldExperienceNotificationOptInResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceNotificationOptInResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationOptInResponseData {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'optedIn': json['optedIn'],
		'source': json['source'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetWorldExperienceNotificationOptInResponseDataToJSON(value?: GetWorldExperienceNotificationOptInResponseData | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'optedIn': value.optedIn,
		'source': value.source,
		'updatedAt': value.updatedAt,
	};
}
