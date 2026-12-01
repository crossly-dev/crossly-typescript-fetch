import { CreateWorldExperiencePurchaseResponseData, CreateWorldExperiencePurchaseResponseDataFromJSON, CreateWorldExperiencePurchaseResponseDataToJSON } from './CreateWorldExperiencePurchaseResponseData.ts';
export interface CreateWorldExperiencePurchaseResponse {
	data: CreateWorldExperiencePurchaseResponseData;
}
export function CreateWorldExperiencePurchaseResponseFromJSON(json: any): CreateWorldExperiencePurchaseResponse {
	return CreateWorldExperiencePurchaseResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePurchaseResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePurchaseResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePurchaseResponseToJSON(value?: CreateWorldExperiencePurchaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePurchaseResponseDataToJSON(value.data),
	};
}
