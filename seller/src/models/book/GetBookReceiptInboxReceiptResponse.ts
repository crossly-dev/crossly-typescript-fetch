import { GetBookReceiptInboxReceiptResponseData, GetBookReceiptInboxReceiptResponseDataFromJSON, GetBookReceiptInboxReceiptResponseDataToJSON } from './GetBookReceiptInboxReceiptResponseData.ts';
export interface GetBookReceiptInboxReceiptResponse {
	data: GetBookReceiptInboxReceiptResponseData;
}
export function GetBookReceiptInboxReceiptResponseFromJSON(json: any): GetBookReceiptInboxReceiptResponse {
	return GetBookReceiptInboxReceiptResponseFromJSONTyped(json, false);
}
export function GetBookReceiptInboxReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookReceiptInboxReceiptResponse {
	if (json == null) return json;
	return {
		'data': GetBookReceiptInboxReceiptResponseDataFromJSON(json['data']),
	};
}
export function GetBookReceiptInboxReceiptResponseToJSON(value?: GetBookReceiptInboxReceiptResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookReceiptInboxReceiptResponseDataToJSON(value.data),
	};
}
