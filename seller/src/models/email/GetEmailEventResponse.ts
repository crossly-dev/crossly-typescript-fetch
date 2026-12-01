import { GetEmailEventResponseData, GetEmailEventResponseDataFromJSON, GetEmailEventResponseDataToJSON } from './GetEmailEventResponseData.ts';
export interface GetEmailEventResponse {
	data: GetEmailEventResponseData;
}
export function GetEmailEventResponseFromJSON(json: any): GetEmailEventResponse {
	return GetEmailEventResponseFromJSONTyped(json, false);
}
export function GetEmailEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponse {
	if (json == null) return json;
	return {
		'data': GetEmailEventResponseDataFromJSON(json['data']),
	};
}
export function GetEmailEventResponseToJSON(value?: GetEmailEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetEmailEventResponseDataToJSON(value.data),
	};
}
