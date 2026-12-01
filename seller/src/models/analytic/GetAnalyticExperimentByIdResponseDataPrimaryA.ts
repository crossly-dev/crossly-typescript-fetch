export interface GetAnalyticExperimentByIdResponseDataPrimaryA {
	value?: number | null;
	n: number;
	events: number;
}
export function GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json: any): GetAnalyticExperimentByIdResponseDataPrimaryA {
	return GetAnalyticExperimentByIdResponseDataPrimaryAFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataPrimaryAFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataPrimaryA {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'n': json['n'],
		'events': json['events'],
	};
}
export function GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value?: GetAnalyticExperimentByIdResponseDataPrimaryA | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'n': value.n,
		'events': value.events,
	};
}
