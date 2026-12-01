import { CreateBuyerStoreReportResponseData, CreateBuyerStoreReportResponseDataFromJSON, CreateBuyerStoreReportResponseDataToJSON } from './CreateBuyerStoreReportResponseData.ts';
export interface CreateBuyerStoreReportResponse {
	data: CreateBuyerStoreReportResponseData;
}
export function CreateBuyerStoreReportResponseFromJSON(json: any): CreateBuyerStoreReportResponse {
	return CreateBuyerStoreReportResponseFromJSONTyped(json, false);
}
export function CreateBuyerStoreReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerStoreReportResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerStoreReportResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerStoreReportResponseToJSON(value?: CreateBuyerStoreReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerStoreReportResponseDataToJSON(value.data),
	};
}
