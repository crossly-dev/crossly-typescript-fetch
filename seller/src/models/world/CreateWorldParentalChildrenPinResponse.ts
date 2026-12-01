import { CreateWorldParentalChildrenPinResponseData, CreateWorldParentalChildrenPinResponseDataFromJSON, CreateWorldParentalChildrenPinResponseDataToJSON } from './CreateWorldParentalChildrenPinResponseData.ts';
export interface CreateWorldParentalChildrenPinResponse {
	data: CreateWorldParentalChildrenPinResponseData;
}
export function CreateWorldParentalChildrenPinResponseFromJSON(json: any): CreateWorldParentalChildrenPinResponse {
	return CreateWorldParentalChildrenPinResponseFromJSONTyped(json, false);
}
export function CreateWorldParentalChildrenPinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldParentalChildrenPinResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldParentalChildrenPinResponseToJSON(value?: CreateWorldParentalChildrenPinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldParentalChildrenPinResponseDataToJSON(value.data),
	};
}
