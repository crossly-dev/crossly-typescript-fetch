import { CreateWorldAttendantTestChatResponseData, CreateWorldAttendantTestChatResponseDataFromJSON, CreateWorldAttendantTestChatResponseDataToJSON } from './CreateWorldAttendantTestChatResponseData.ts';
export interface CreateWorldAttendantTestChatResponse {
	data: CreateWorldAttendantTestChatResponseData;
}
export function CreateWorldAttendantTestChatResponseFromJSON(json: any): CreateWorldAttendantTestChatResponse {
	return CreateWorldAttendantTestChatResponseFromJSONTyped(json, false);
}
export function CreateWorldAttendantTestChatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldAttendantTestChatResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldAttendantTestChatResponseToJSON(value?: CreateWorldAttendantTestChatResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldAttendantTestChatResponseDataToJSON(value.data),
	};
}
