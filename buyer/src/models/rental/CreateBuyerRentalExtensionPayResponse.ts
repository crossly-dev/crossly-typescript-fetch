import { CreateBuyerRentalExtensionPayResponseData, CreateBuyerRentalExtensionPayResponseDataFromJSON, CreateBuyerRentalExtensionPayResponseDataToJSON } from './CreateBuyerRentalExtensionPayResponseData.ts';
export interface CreateBuyerRentalExtensionPayResponse {
	data: CreateBuyerRentalExtensionPayResponseData;
}
export function CreateBuyerRentalExtensionPayResponseFromJSON(json: any): CreateBuyerRentalExtensionPayResponse {
	return CreateBuyerRentalExtensionPayResponseFromJSONTyped(json, false);
}
export function CreateBuyerRentalExtensionPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionPayResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerRentalExtensionPayResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerRentalExtensionPayResponseToJSON(value?: CreateBuyerRentalExtensionPayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerRentalExtensionPayResponseDataToJSON(value.data),
	};
}
