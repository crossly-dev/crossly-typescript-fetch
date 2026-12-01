import { CreateOrderPickupResponseData, CreateOrderPickupResponseDataFromJSON, CreateOrderPickupResponseDataToJSON } from './CreateOrderPickupResponseData.ts';
export interface CreateOrderPickupResponse {
	data: CreateOrderPickupResponseData;
}
export function CreateOrderPickupResponseFromJSON(json: any): CreateOrderPickupResponse {
	return CreateOrderPickupResponseFromJSONTyped(json, false);
}
export function CreateOrderPickupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupResponse {
	if (json == null) return json;
	return {
		'data': CreateOrderPickupResponseDataFromJSON(json['data']),
	};
}
export function CreateOrderPickupResponseToJSON(value?: CreateOrderPickupResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateOrderPickupResponseDataToJSON(value.data),
	};
}
