import { GetBookReceiptInboxResponseData, GetBookReceiptInboxResponseDataFromJSON, GetBookReceiptInboxResponseDataToJSON } from './GetBookReceiptInboxResponseData.ts';
export interface GetBookReceiptInboxResponse {
	data: GetBookReceiptInboxResponseData;
}
export function GetBookReceiptInboxResponseFromJSON(json: any): GetBookReceiptInboxResponse {
	return GetBookReceiptInboxResponseFromJSONTyped(json, false);
}
export function GetBookReceiptInboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxResponse {
	if (json == null) return json;
	return {
		'data': GetBookReceiptInboxResponseDataFromJSON(json['data']),
	};
}
export function GetBookReceiptInboxResponseToJSON(value?: GetBookReceiptInboxResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookReceiptInboxResponseDataToJSON(value.data),
	};
}
