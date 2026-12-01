export interface GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
	key: string;
	source?: string | null;
	message?: string | null;
	count: number;
}
export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
	return GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf6TopErrors {
	if (json == null) return json;
	return {
		'key': json['key'],
		'source': json['source'] ?? undefined,
		'message': json['message'] ?? undefined,
		'count': json['count'],
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOf6TopErrorsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf6TopErrors | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'source': value.source,
		'message': value.message,
		'count': value.count,
	};
}
