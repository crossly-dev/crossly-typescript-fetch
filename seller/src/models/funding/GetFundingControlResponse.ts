import { GetFundingControlResponseData, GetFundingControlResponseDataFromJSON, GetFundingControlResponseDataToJSON } from './GetFundingControlResponseData.ts';
export interface GetFundingControlResponse {
	data: GetFundingControlResponseData;
}
export function GetFundingControlResponseFromJSON(json: any): GetFundingControlResponse {
	return GetFundingControlResponseFromJSONTyped(json, false);
}
export function GetFundingControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponse {
	if (json == null) return json;
	return {
		'data': GetFundingControlResponseDataFromJSON(json['data']),
	};
}
export function GetFundingControlResponseToJSON(value?: GetFundingControlResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingControlResponseDataToJSON(value.data),
	};
}
