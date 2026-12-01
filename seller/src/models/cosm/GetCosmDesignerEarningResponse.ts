import { GetCosmDesignerEarningResponseData, GetCosmDesignerEarningResponseDataFromJSON, GetCosmDesignerEarningResponseDataToJSON } from './GetCosmDesignerEarningResponseData.ts';
export interface GetCosmDesignerEarningResponse {
	data: GetCosmDesignerEarningResponseData;
}
export function GetCosmDesignerEarningResponseFromJSON(json: any): GetCosmDesignerEarningResponse {
	return GetCosmDesignerEarningResponseFromJSONTyped(json, false);
}
export function GetCosmDesignerEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerEarningResponse {
	if (json == null) return json;
	return {
		'data': GetCosmDesignerEarningResponseDataFromJSON(json['data']),
	};
}
export function GetCosmDesignerEarningResponseToJSON(value?: GetCosmDesignerEarningResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmDesignerEarningResponseDataToJSON(value.data),
	};
}
