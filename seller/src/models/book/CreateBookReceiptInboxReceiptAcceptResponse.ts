import { CreateBookReceiptInboxReceiptAcceptResponseData, CreateBookReceiptInboxReceiptAcceptResponseDataFromJSON, CreateBookReceiptInboxReceiptAcceptResponseDataToJSON } from './CreateBookReceiptInboxReceiptAcceptResponseData.ts';
export interface CreateBookReceiptInboxReceiptAcceptResponse {
	data: CreateBookReceiptInboxReceiptAcceptResponseData;
}
export function CreateBookReceiptInboxReceiptAcceptResponseFromJSON(json: any): CreateBookReceiptInboxReceiptAcceptResponse {
	return CreateBookReceiptInboxReceiptAcceptResponseFromJSONTyped(json, false);
}
export function CreateBookReceiptInboxReceiptAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookReceiptInboxReceiptAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateBookReceiptInboxReceiptAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateBookReceiptInboxReceiptAcceptResponseToJSON(value?: CreateBookReceiptInboxReceiptAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBookReceiptInboxReceiptAcceptResponseDataToJSON(value.data),
	};
}
