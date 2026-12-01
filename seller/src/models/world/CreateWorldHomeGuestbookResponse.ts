import { CreateWorldHomeGuestbookResponseData, CreateWorldHomeGuestbookResponseDataFromJSON, CreateWorldHomeGuestbookResponseDataToJSON } from './CreateWorldHomeGuestbookResponseData.ts';
export interface CreateWorldHomeGuestbookResponse {
	data: CreateWorldHomeGuestbookResponseData;
}
export function CreateWorldHomeGuestbookResponseFromJSON(json: any): CreateWorldHomeGuestbookResponse {
	return CreateWorldHomeGuestbookResponseFromJSONTyped(json, false);
}
export function CreateWorldHomeGuestbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeGuestbookResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldHomeGuestbookResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldHomeGuestbookResponseToJSON(value?: CreateWorldHomeGuestbookResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldHomeGuestbookResponseDataToJSON(value.data),
	};
}
