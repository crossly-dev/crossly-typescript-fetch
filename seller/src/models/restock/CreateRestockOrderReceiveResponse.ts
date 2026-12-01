import { CreateRestockOrderReceiveResponseData, CreateRestockOrderReceiveResponseDataFromJSON, CreateRestockOrderReceiveResponseDataToJSON } from './CreateRestockOrderReceiveResponseData.ts';
export interface CreateRestockOrderReceiveResponse {
	data: CreateRestockOrderReceiveResponseData;
}
export function CreateRestockOrderReceiveResponseFromJSON(json: any): CreateRestockOrderReceiveResponse {
	return CreateRestockOrderReceiveResponseFromJSONTyped(json, false);
}
export function CreateRestockOrderReceiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderReceiveResponse {
	if (json == null) return json;
	return {
		'data': CreateRestockOrderReceiveResponseDataFromJSON(json['data']),
	};
}
export function CreateRestockOrderReceiveResponseToJSON(value?: CreateRestockOrderReceiveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateRestockOrderReceiveResponseDataToJSON(value.data),
	};
}
