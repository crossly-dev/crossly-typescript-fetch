import { CreateBuyerRentalExtensionResponseData, CreateBuyerRentalExtensionResponseDataFromJSON, CreateBuyerRentalExtensionResponseDataToJSON } from './CreateBuyerRentalExtensionResponseData.ts';
export interface CreateBuyerRentalExtensionResponse {
	data: CreateBuyerRentalExtensionResponseData;
}
export function CreateBuyerRentalExtensionResponseFromJSON(json: any): CreateBuyerRentalExtensionResponse {
	return CreateBuyerRentalExtensionResponseFromJSONTyped(json, false);
}
export function CreateBuyerRentalExtensionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerRentalExtensionResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerRentalExtensionResponseToJSON(value?: CreateBuyerRentalExtensionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerRentalExtensionResponseDataToJSON(value.data),
	};
}
