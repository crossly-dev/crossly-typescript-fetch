import { GetCosmDesignerCopyStateResponseData, GetCosmDesignerCopyStateResponseDataFromJSON, GetCosmDesignerCopyStateResponseDataToJSON } from './GetCosmDesignerCopyStateResponseData.ts';
export interface GetCosmDesignerCopyStateResponse {
	data: GetCosmDesignerCopyStateResponseData;
}
export function GetCosmDesignerCopyStateResponseFromJSON(json: any): GetCosmDesignerCopyStateResponse {
	return GetCosmDesignerCopyStateResponseFromJSONTyped(json, false);
}
export function GetCosmDesignerCopyStateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerCopyStateResponse {
	if (json == null) return json;
	return {
		'data': GetCosmDesignerCopyStateResponseDataFromJSON(json['data']),
	};
}
export function GetCosmDesignerCopyStateResponseToJSON(value?: GetCosmDesignerCopyStateResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmDesignerCopyStateResponseDataToJSON(value.data),
	};
}
