import { GetFundingLineResponseData, GetFundingLineResponseDataFromJSON, GetFundingLineResponseDataToJSON } from './GetFundingLineResponseData.ts';
export interface GetFundingLineResponse {
	data: GetFundingLineResponseData;
}
export function GetFundingLineResponseFromJSON(json: any): GetFundingLineResponse {
	return GetFundingLineResponseFromJSONTyped(json, false);
}
export function GetFundingLineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponse {
	if (json == null) return json;
	return {
		'data': GetFundingLineResponseDataFromJSON(json['data']),
	};
}
export function GetFundingLineResponseToJSON(value?: GetFundingLineResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingLineResponseDataToJSON(value.data),
	};
}
