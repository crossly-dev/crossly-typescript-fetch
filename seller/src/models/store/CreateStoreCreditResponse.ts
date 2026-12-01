import { CreateStoreCreditResponseData, CreateStoreCreditResponseDataFromJSON, CreateStoreCreditResponseDataToJSON } from './CreateStoreCreditResponseData.ts';
export interface CreateStoreCreditResponse {
	data: CreateStoreCreditResponseData;
}
export function CreateStoreCreditResponseFromJSON(json: any): CreateStoreCreditResponse {
	return CreateStoreCreditResponseFromJSONTyped(json, false);
}
export function CreateStoreCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreCreditResponse {
	if (json == null) return json;
	return {
		'data': CreateStoreCreditResponseDataFromJSON(json['data']),
	};
}
export function CreateStoreCreditResponseToJSON(value?: CreateStoreCreditResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStoreCreditResponseDataToJSON(value.data),
	};
}
