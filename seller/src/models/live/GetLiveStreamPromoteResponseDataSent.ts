export interface GetLiveStreamPromoteResponseDataSent {
	kind: GetLiveStreamPromoteResponseDataSentKindEnum;
	sentAt: string;
	ref?: { [key: string]: any; } | null;
}
export enum GetLiveStreamPromoteResponseDataSentKindEnum {
	Email = 'email',
	StoryCountdown = 'story_countdown',
	StoryLive = 'story_live',
	PushReminder = 'push_reminder',
	PushLive = 'push_live'
}
export function GetLiveStreamPromoteResponseDataSentFromJSON(json: any): GetLiveStreamPromoteResponseDataSent {
	return GetLiveStreamPromoteResponseDataSentFromJSONTyped(json, false);
}
export function GetLiveStreamPromoteResponseDataSentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponseDataSent {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'sentAt': json['sentAt'],
		'ref': json['ref'] ?? undefined,
	};
}
export function GetLiveStreamPromoteResponseDataSentToJSON(value?: GetLiveStreamPromoteResponseDataSent | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'sentAt': value.sentAt,
		'ref': value.ref,
	};
}
