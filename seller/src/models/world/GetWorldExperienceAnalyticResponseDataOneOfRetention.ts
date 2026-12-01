export interface GetWorldExperienceAnalyticResponseDataOneOfRetention {
	d1?: number | null;
	d7?: number | null;
	d28?: number | null;
}
export function GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfRetention {
	return GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOfRetentionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfRetention {
	if (json == null) return json;
	return {
		'd1': json['d1'] ?? undefined,
		'd7': json['d7'] ?? undefined,
		'd28': json['d28'] ?? undefined,
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOfRetentionToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfRetention | null): any {
	if (value == null) return value;
	return {
		'd1': value.d1,
		'd7': value.d7,
		'd28': value.d28,
	};
}
