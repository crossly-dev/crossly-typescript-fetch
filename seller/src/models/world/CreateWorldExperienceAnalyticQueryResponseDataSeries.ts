export interface CreateWorldExperienceAnalyticQueryResponseDataSeries {
	at: string;
	group: string;
	value?: number | null;
}
export function CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponseDataSeries {
	return CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSONTyped(json, false);
}
export function CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponseDataSeries {
	if (json == null) return json;
	return {
		'at': json['at'],
		'group': json['group'],
		'value': json['value'] ?? undefined,
	};
}
export function CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON(value?: CreateWorldExperienceAnalyticQueryResponseDataSeries | null): any {
	if (value == null) return value;
	return {
		'at': value.at,
		'group': value.group,
		'value': value.value,
	};
}
