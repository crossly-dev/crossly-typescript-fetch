import { DeleteWorldHomeGuestbookResponseData, DeleteWorldHomeGuestbookResponseDataFromJSON, DeleteWorldHomeGuestbookResponseDataToJSON } from './DeleteWorldHomeGuestbookResponseData.ts';
export interface DeleteWorldHomeGuestbookResponse {
	data: DeleteWorldHomeGuestbookResponseData;
}
export function DeleteWorldHomeGuestbookResponseFromJSON(json: any): DeleteWorldHomeGuestbookResponse {
	return DeleteWorldHomeGuestbookResponseFromJSONTyped(json, false);
}
export function DeleteWorldHomeGuestbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldHomeGuestbookResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldHomeGuestbookResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldHomeGuestbookResponseToJSON(value?: DeleteWorldHomeGuestbookResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldHomeGuestbookResponseDataToJSON(value.data),
	};
}
