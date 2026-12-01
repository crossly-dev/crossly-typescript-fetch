import { CreateWorldGameStoreCheckoutResponseData, CreateWorldGameStoreCheckoutResponseDataFromJSON, CreateWorldGameStoreCheckoutResponseDataToJSON } from './CreateWorldGameStoreCheckoutResponseData.ts';
export interface CreateWorldGameStoreCheckoutResponse {
	data: CreateWorldGameStoreCheckoutResponseData;
}
export function CreateWorldGameStoreCheckoutResponseFromJSON(json: any): CreateWorldGameStoreCheckoutResponse {
	return CreateWorldGameStoreCheckoutResponseFromJSONTyped(json, false);
}
export function CreateWorldGameStoreCheckoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameStoreCheckoutResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGameStoreCheckoutResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGameStoreCheckoutResponseToJSON(value?: CreateWorldGameStoreCheckoutResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGameStoreCheckoutResponseDataToJSON(value.data),
	};
}
