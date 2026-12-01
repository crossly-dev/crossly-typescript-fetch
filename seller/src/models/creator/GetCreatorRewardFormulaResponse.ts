import { GetCreatorRewardFormulaResponseData, GetCreatorRewardFormulaResponseDataFromJSON, GetCreatorRewardFormulaResponseDataToJSON } from './GetCreatorRewardFormulaResponseData.ts';
export interface GetCreatorRewardFormulaResponse {
	data: GetCreatorRewardFormulaResponseData;
}
export function GetCreatorRewardFormulaResponseFromJSON(json: any): GetCreatorRewardFormulaResponse {
	return GetCreatorRewardFormulaResponseFromJSONTyped(json, false);
}
export function GetCreatorRewardFormulaResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorRewardFormulaResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorRewardFormulaResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorRewardFormulaResponseToJSON(value?: GetCreatorRewardFormulaResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorRewardFormulaResponseDataToJSON(value.data),
	};
}
