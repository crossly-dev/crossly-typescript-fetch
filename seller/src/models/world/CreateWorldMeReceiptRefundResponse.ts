import { CreateWorldMeReceiptRefundResponseData, CreateWorldMeReceiptRefundResponseDataFromJSON, CreateWorldMeReceiptRefundResponseDataToJSON } from './CreateWorldMeReceiptRefundResponseData.ts';
export interface CreateWorldMeReceiptRefundResponse {
	data: CreateWorldMeReceiptRefundResponseData;
}
export function CreateWorldMeReceiptRefundResponseFromJSON(json: any): CreateWorldMeReceiptRefundResponse {
	return CreateWorldMeReceiptRefundResponseFromJSONTyped(json, false);
}
export function CreateWorldMeReceiptRefundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeReceiptRefundResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldMeReceiptRefundResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldMeReceiptRefundResponseToJSON(value?: CreateWorldMeReceiptRefundResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldMeReceiptRefundResponseDataToJSON(value.data),
	};
}
