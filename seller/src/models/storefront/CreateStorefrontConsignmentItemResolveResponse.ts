import { CreateStorefrontConsignmentItemResolveResponseData, CreateStorefrontConsignmentItemResolveResponseDataFromJSON, CreateStorefrontConsignmentItemResolveResponseDataToJSON } from './CreateStorefrontConsignmentItemResolveResponseData.ts';
export interface CreateStorefrontConsignmentItemResolveResponse {
	data: CreateStorefrontConsignmentItemResolveResponseData;
}
export function CreateStorefrontConsignmentItemResolveResponseFromJSON(json: any): CreateStorefrontConsignmentItemResolveResponse {
	return CreateStorefrontConsignmentItemResolveResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentItemResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentItemResolveResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontConsignmentItemResolveResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentItemResolveResponseToJSON(value?: CreateStorefrontConsignmentItemResolveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontConsignmentItemResolveResponseDataToJSON(value.data),
	};
}
