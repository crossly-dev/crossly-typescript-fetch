import { GetBuyerPackFairnessResponseData, GetBuyerPackFairnessResponseDataFromJSON, GetBuyerPackFairnessResponseDataToJSON } from './GetBuyerPackFairnessResponseData.ts';
export interface GetBuyerPackFairnessResponse {
	data: GetBuyerPackFairnessResponseData;
}
export function GetBuyerPackFairnessResponseFromJSON(json: any): GetBuyerPackFairnessResponse {
	return GetBuyerPackFairnessResponseFromJSONTyped(json, false);
}
export function GetBuyerPackFairnessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPackFairnessResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerPackFairnessResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerPackFairnessResponseToJSON(value?: GetBuyerPackFairnessResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerPackFairnessResponseDataToJSON(value.data),
	};
}
