import { CreateDiscountCodePauseAllRequest, CreateDiscountCodePauseAllRequestFromJSON, CreateDiscountCodePauseAllRequestToJSON } from '../discount/CreateDiscountCodePauseAllRequest.ts';
export interface CreateCbxBoostPauseResponse {
	data: CreateDiscountCodePauseAllRequest;
}
export function CreateCbxBoostPauseResponseFromJSON(json: any): CreateCbxBoostPauseResponse {
	return CreateCbxBoostPauseResponseFromJSONTyped(json, false);
}
export function CreateCbxBoostPauseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostPauseResponse {
	if (json == null) return json;
	return {
		'data': CreateDiscountCodePauseAllRequestFromJSON(json['data']),
	};
}
export function CreateCbxBoostPauseResponseToJSON(value?: CreateCbxBoostPauseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDiscountCodePauseAllRequestToJSON(value.data),
	};
}
