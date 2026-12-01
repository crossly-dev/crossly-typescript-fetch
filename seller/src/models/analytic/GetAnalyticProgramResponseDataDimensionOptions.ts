export interface GetAnalyticProgramResponseDataDimensionOptions {
	id: string;
	label: string;
}
export function GetAnalyticProgramResponseDataDimensionOptionsFromJSON(json: any): GetAnalyticProgramResponseDataDimensionOptions {
	return GetAnalyticProgramResponseDataDimensionOptionsFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataDimensionOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataDimensionOptions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
	};
}
export function GetAnalyticProgramResponseDataDimensionOptionsToJSON(value?: GetAnalyticProgramResponseDataDimensionOptions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
	};
}
