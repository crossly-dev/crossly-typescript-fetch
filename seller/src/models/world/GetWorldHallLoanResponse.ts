import { GetWorldHallLoanResponseData, GetWorldHallLoanResponseDataFromJSON, GetWorldHallLoanResponseDataToJSON } from './GetWorldHallLoanResponseData.ts';
export interface GetWorldHallLoanResponse {
	data: GetWorldHallLoanResponseData;
}
export function GetWorldHallLoanResponseFromJSON(json: any): GetWorldHallLoanResponse {
	return GetWorldHallLoanResponseFromJSONTyped(json, false);
}
export function GetWorldHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponse {
	if (json == null) return json;
	return {
		'data': GetWorldHallLoanResponseDataFromJSON(json['data']),
	};
}
export function GetWorldHallLoanResponseToJSON(value?: GetWorldHallLoanResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldHallLoanResponseDataToJSON(value.data),
	};
}
