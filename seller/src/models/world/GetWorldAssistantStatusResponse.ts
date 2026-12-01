import { GetWorldAssistantStatusResponseData, GetWorldAssistantStatusResponseDataFromJSON, GetWorldAssistantStatusResponseDataToJSON } from './GetWorldAssistantStatusResponseData.ts';
export interface GetWorldAssistantStatusResponse {
	data: GetWorldAssistantStatusResponseData;
}
export function GetWorldAssistantStatusResponseFromJSON(json: any): GetWorldAssistantStatusResponse {
	return GetWorldAssistantStatusResponseFromJSONTyped(json, false);
}
export function GetWorldAssistantStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAssistantStatusResponse {
	if (json == null) return json;
	return {
		'data': GetWorldAssistantStatusResponseDataFromJSON(json['data']),
	};
}
export function GetWorldAssistantStatusResponseToJSON(value?: GetWorldAssistantStatusResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldAssistantStatusResponseDataToJSON(value.data),
	};
}
