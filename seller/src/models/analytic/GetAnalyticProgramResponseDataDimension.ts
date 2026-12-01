import { GetAnalyticProgramResponseDataDimensionOptions, GetAnalyticProgramResponseDataDimensionOptionsFromJSON, GetAnalyticProgramResponseDataDimensionOptionsToJSON } from './GetAnalyticProgramResponseDataDimensionOptions.ts';
export interface GetAnalyticProgramResponseDataDimension {
	param: string;
	current: string;
	options: Array<GetAnalyticProgramResponseDataDimensionOptions>;
}
export function GetAnalyticProgramResponseDataDimensionFromJSON(json: any): GetAnalyticProgramResponseDataDimension {
	return GetAnalyticProgramResponseDataDimensionFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataDimensionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataDimension {
	if (json == null) return json;
	return {
		'param': json['param'],
		'current': json['current'],
		'options': ((json['options'] as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsFromJSON)),
	};
}
export function GetAnalyticProgramResponseDataDimensionToJSON(value?: GetAnalyticProgramResponseDataDimension | null): any {
	if (value == null) return value;
	return {
		'param': value.param,
		'current': value.current,
		'options': ((value.options as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsToJSON)),
	};
}
