import { GetBuyerCaseResponseData, GetBuyerCaseResponseDataFromJSON, GetBuyerCaseResponseDataToJSON } from './GetBuyerCaseResponseData.ts';
export interface GetBuyerCaseResponse {
	data: GetBuyerCaseResponseData;
}
export function GetBuyerCaseResponseFromJSON(json: any): GetBuyerCaseResponse {
	return GetBuyerCaseResponseFromJSONTyped(json, false);
}
export function GetBuyerCaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerCaseResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerCaseResponseToJSON(value?: GetBuyerCaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerCaseResponseDataToJSON(value.data),
	};
}
