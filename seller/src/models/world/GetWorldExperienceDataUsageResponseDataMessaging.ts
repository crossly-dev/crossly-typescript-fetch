export interface GetWorldExperienceDataUsageResponseDataMessaging {
	publishesPerMinute: number;
}
export function GetWorldExperienceDataUsageResponseDataMessagingFromJSON(json: any): GetWorldExperienceDataUsageResponseDataMessaging {
	return GetWorldExperienceDataUsageResponseDataMessagingFromJSONTyped(json, false);
}
export function GetWorldExperienceDataUsageResponseDataMessagingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDataUsageResponseDataMessaging {
	if (json == null) return json;
	return {
		'publishesPerMinute': json['publishesPerMinute'],
	};
}
export function GetWorldExperienceDataUsageResponseDataMessagingToJSON(value?: GetWorldExperienceDataUsageResponseDataMessaging | null): any {
	if (value == null) return value;
	return {
		'publishesPerMinute': value.publishesPerMinute,
	};
}
