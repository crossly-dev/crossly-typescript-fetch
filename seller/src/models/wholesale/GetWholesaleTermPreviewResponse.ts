import { GetWholesaleTermPreviewResponseData, GetWholesaleTermPreviewResponseDataFromJSON, GetWholesaleTermPreviewResponseDataToJSON } from './GetWholesaleTermPreviewResponseData.ts';
export interface GetWholesaleTermPreviewResponse {
	data: GetWholesaleTermPreviewResponseData;
}
export function GetWholesaleTermPreviewResponseFromJSON(json: any): GetWholesaleTermPreviewResponse {
	return GetWholesaleTermPreviewResponseFromJSONTyped(json, false);
}
export function GetWholesaleTermPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleTermPreviewResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleTermPreviewResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleTermPreviewResponseToJSON(value?: GetWholesaleTermPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleTermPreviewResponseDataToJSON(value.data),
	};
}
