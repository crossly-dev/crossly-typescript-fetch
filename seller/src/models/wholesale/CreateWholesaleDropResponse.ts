import { CreateWholesaleDropResponseData, CreateWholesaleDropResponseDataFromJSON, CreateWholesaleDropResponseDataToJSON } from './CreateWholesaleDropResponseData.ts';
export interface CreateWholesaleDropResponse {
	data: CreateWholesaleDropResponseData;
}
export function CreateWholesaleDropResponseFromJSON(json: any): CreateWholesaleDropResponse {
	return CreateWholesaleDropResponseFromJSONTyped(json, false);
}
export function CreateWholesaleDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleDropResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleDropResponseToJSON(value?: CreateWholesaleDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleDropResponseDataToJSON(value.data),
	};
}
