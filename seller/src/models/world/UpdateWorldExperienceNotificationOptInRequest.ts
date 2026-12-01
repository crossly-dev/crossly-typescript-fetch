export interface UpdateWorldExperienceNotificationOptInRequest {
	optedIn: boolean;
	source?: UpdateWorldExperienceNotificationOptInRequestSourceEnum;
	timeZone?: string | null;
}
export enum UpdateWorldExperienceNotificationOptInRequestSourceEnum {
	Settings = 'settings',
	Detail = 'detail',
	Event = 'event',
	Game = 'game'
}
export function UpdateWorldExperienceNotificationOptInRequestFromJSON(json: any): UpdateWorldExperienceNotificationOptInRequest {
	return UpdateWorldExperienceNotificationOptInRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceNotificationOptInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceNotificationOptInRequest {
	if (json == null) return json;
	return {
		'optedIn': json['optedIn'],
		'source': json['source'] ?? undefined,
		'timeZone': json['timeZone'] ?? undefined,
	};
}
export function UpdateWorldExperienceNotificationOptInRequestToJSON(value?: UpdateWorldExperienceNotificationOptInRequest | null): any {
	if (value == null) return value;
	return {
		'optedIn': value.optedIn,
		'source': value.source,
		'timeZone': value.timeZone,
	};
}
