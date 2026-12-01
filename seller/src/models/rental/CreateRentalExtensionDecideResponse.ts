import { CreateRentalExtensionDecideResponseData, CreateRentalExtensionDecideResponseDataFromJSON, CreateRentalExtensionDecideResponseDataToJSON } from './CreateRentalExtensionDecideResponseData.ts';
export interface CreateRentalExtensionDecideResponse {
	data: CreateRentalExtensionDecideResponseData;
}
export function CreateRentalExtensionDecideResponseFromJSON(json: any): CreateRentalExtensionDecideResponse {
	return CreateRentalExtensionDecideResponseFromJSONTyped(json, false);
}
export function CreateRentalExtensionDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalExtensionDecideResponse {
	if (json == null) return json;
	return {
		'data': CreateRentalExtensionDecideResponseDataFromJSON(json['data']),
	};
}
export function CreateRentalExtensionDecideResponseToJSON(value?: CreateRentalExtensionDecideResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateRentalExtensionDecideResponseDataToJSON(value.data),
	};
}
