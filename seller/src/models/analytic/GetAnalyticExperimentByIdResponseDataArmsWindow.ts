export interface GetAnalyticExperimentByIdResponseDataArmsWindow {
	start?: string | null;
	end?: string | null;
}
export function GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArmsWindow {
	return GetAnalyticExperimentByIdResponseDataArmsWindowFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataArmsWindowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArmsWindow {
	if (json == null) return json;
	return {
		'start': json['start'] ?? undefined,
		'end': json['end'] ?? undefined,
	};
}
export function GetAnalyticExperimentByIdResponseDataArmsWindowToJSON(value?: GetAnalyticExperimentByIdResponseDataArmsWindow | null): any {
	if (value == null) return value;
	return {
		'start': value.start,
		'end': value.end,
	};
}
