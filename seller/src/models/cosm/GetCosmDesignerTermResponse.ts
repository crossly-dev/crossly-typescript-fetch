import { GetCosmDesignerTermResponseData, GetCosmDesignerTermResponseDataFromJSON, GetCosmDesignerTermResponseDataToJSON } from './GetCosmDesignerTermResponseData.ts';
export interface GetCosmDesignerTermResponse {
	data: GetCosmDesignerTermResponseData;
}
export function GetCosmDesignerTermResponseFromJSON(json: any): GetCosmDesignerTermResponse {
	return GetCosmDesignerTermResponseFromJSONTyped(json, false);
}
export function GetCosmDesignerTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponse {
	if (json == null) return json;
	return {
		'data': GetCosmDesignerTermResponseDataFromJSON(json['data']),
	};
}
export function GetCosmDesignerTermResponseToJSON(value?: GetCosmDesignerTermResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmDesignerTermResponseDataToJSON(value.data),
	};
}
