import { CreateWholesaleRequestDecideResponseData, CreateWholesaleRequestDecideResponseDataFromJSON, CreateWholesaleRequestDecideResponseDataToJSON } from './CreateWholesaleRequestDecideResponseData.ts';
export interface CreateWholesaleRequestDecideResponse {
	data: CreateWholesaleRequestDecideResponseData;
}
export function CreateWholesaleRequestDecideResponseFromJSON(json: any): CreateWholesaleRequestDecideResponse {
	return CreateWholesaleRequestDecideResponseFromJSONTyped(json, false);
}
export function CreateWholesaleRequestDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleRequestDecideResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleRequestDecideResponseToJSON(value?: CreateWholesaleRequestDecideResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleRequestDecideResponseDataToJSON(value.data),
	};
}
