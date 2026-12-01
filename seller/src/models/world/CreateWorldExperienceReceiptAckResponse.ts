import { CreateWorldExperienceReceiptAckResponseData, CreateWorldExperienceReceiptAckResponseDataFromJSON, CreateWorldExperienceReceiptAckResponseDataToJSON } from './CreateWorldExperienceReceiptAckResponseData.ts';
export interface CreateWorldExperienceReceiptAckResponse {
	data: CreateWorldExperienceReceiptAckResponseData;
}
export function CreateWorldExperienceReceiptAckResponseFromJSON(json: any): CreateWorldExperienceReceiptAckResponse {
	return CreateWorldExperienceReceiptAckResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceReceiptAckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReceiptAckResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceReceiptAckResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceReceiptAckResponseToJSON(value?: CreateWorldExperienceReceiptAckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceReceiptAckResponseDataToJSON(value.data),
	};
}
