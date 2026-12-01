import { GetWorldParentalMeResponseData, GetWorldParentalMeResponseDataFromJSON, GetWorldParentalMeResponseDataToJSON } from './GetWorldParentalMeResponseData.ts';
export interface GetWorldParentalMeResponse {
	data: GetWorldParentalMeResponseData;
}
export function GetWorldParentalMeResponseFromJSON(json: any): GetWorldParentalMeResponse {
	return GetWorldParentalMeResponseFromJSONTyped(json, false);
}
export function GetWorldParentalMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldParentalMeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldParentalMeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldParentalMeResponseToJSON(value?: GetWorldParentalMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldParentalMeResponseDataToJSON(value.data),
	};
}
