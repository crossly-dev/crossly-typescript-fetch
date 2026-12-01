export interface GetWorldExperienceAnalyticResponseDataOneOf1SessionLength {
	bucket: string;
	sessions: number;
}
export function GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf1SessionLength {
	return GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf1SessionLength {
	if (json == null) return json;
	return {
		'bucket': json['bucket'],
		'sessions': json['sessions'],
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOf1SessionLengthToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf1SessionLength | null): any {
	if (value == null) return value;
	return {
		'bucket': value.bucket,
		'sessions': value.sessions,
	};
}
