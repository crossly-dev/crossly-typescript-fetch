import { CreateOrderPickupLabelResponseData, CreateOrderPickupLabelResponseDataFromJSON, CreateOrderPickupLabelResponseDataToJSON } from './CreateOrderPickupLabelResponseData.ts';
export interface CreateOrderPickupLabelResponse {
	data: CreateOrderPickupLabelResponseData;
}
export function CreateOrderPickupLabelResponseFromJSON(json: any): CreateOrderPickupLabelResponse {
	return CreateOrderPickupLabelResponseFromJSONTyped(json, false);
}
export function CreateOrderPickupLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupLabelResponse {
	if (json == null) return json;
	return {
		'data': CreateOrderPickupLabelResponseDataFromJSON(json['data']),
	};
}
export function CreateOrderPickupLabelResponseToJSON(value?: CreateOrderPickupLabelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateOrderPickupLabelResponseDataToJSON(value.data),
	};
}
