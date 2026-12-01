import { CreateCbxRedemptionResponseData, CreateCbxRedemptionResponseDataFromJSON, CreateCbxRedemptionResponseDataToJSON } from './CreateCbxRedemptionResponseData.ts';
export interface CreateCbxRedemptionResponse {
	data: CreateCbxRedemptionResponseData;
}
export function CreateCbxRedemptionResponseFromJSON(json: any): CreateCbxRedemptionResponse {
	return CreateCbxRedemptionResponseFromJSONTyped(json, false);
}
export function CreateCbxRedemptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxRedemptionResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxRedemptionResponseToJSON(value?: CreateCbxRedemptionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxRedemptionResponseDataToJSON(value.data),
	};
}
