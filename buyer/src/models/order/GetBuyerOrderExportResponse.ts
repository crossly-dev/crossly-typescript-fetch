import { GetBuyerOrderExportResponseData, GetBuyerOrderExportResponseDataFromJSON, GetBuyerOrderExportResponseDataToJSON } from './GetBuyerOrderExportResponseData.ts';
export interface GetBuyerOrderExportResponse {
	data: GetBuyerOrderExportResponseData;
}
export function GetBuyerOrderExportResponseFromJSON(json: any): GetBuyerOrderExportResponse {
	return GetBuyerOrderExportResponseFromJSONTyped(json, false);
}
export function GetBuyerOrderExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerOrderExportResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerOrderExportResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerOrderExportResponseToJSON(value?: GetBuyerOrderExportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerOrderExportResponseDataToJSON(value.data),
	};
}
