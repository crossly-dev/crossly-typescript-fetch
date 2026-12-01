import { CreateShopLimitRequestResponseData, CreateShopLimitRequestResponseDataFromJSON, CreateShopLimitRequestResponseDataToJSON } from './CreateShopLimitRequestResponseData.ts';
export interface CreateShopLimitRequestResponse {
	data: CreateShopLimitRequestResponseData;
}
export function CreateShopLimitRequestResponseFromJSON(json: any): CreateShopLimitRequestResponse {
	return CreateShopLimitRequestResponseFromJSONTyped(json, false);
}
export function CreateShopLimitRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateShopLimitRequestResponse {
	if (json == null) return json;
	return {
		'data': CreateShopLimitRequestResponseDataFromJSON(json['data']),
	};
}
export function CreateShopLimitRequestResponseToJSON(value?: CreateShopLimitRequestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateShopLimitRequestResponseDataToJSON(value.data),
	};
}
