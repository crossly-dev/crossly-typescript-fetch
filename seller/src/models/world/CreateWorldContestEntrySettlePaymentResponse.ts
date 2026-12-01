import { CreateWorldContestEntrySettlePaymentResponseData, CreateWorldContestEntrySettlePaymentResponseDataFromJSON, CreateWorldContestEntrySettlePaymentResponseDataToJSON } from './CreateWorldContestEntrySettlePaymentResponseData.ts';
export interface CreateWorldContestEntrySettlePaymentResponse {
	data: CreateWorldContestEntrySettlePaymentResponseData;
}
export function CreateWorldContestEntrySettlePaymentResponseFromJSON(json: any): CreateWorldContestEntrySettlePaymentResponse {
	return CreateWorldContestEntrySettlePaymentResponseFromJSONTyped(json, false);
}
export function CreateWorldContestEntrySettlePaymentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestEntrySettlePaymentResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldContestEntrySettlePaymentResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldContestEntrySettlePaymentResponseToJSON(value?: CreateWorldContestEntrySettlePaymentResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldContestEntrySettlePaymentResponseDataToJSON(value.data),
	};
}
