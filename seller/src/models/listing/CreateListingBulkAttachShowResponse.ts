import { CreateListingBulkAttachShowResponseData, CreateListingBulkAttachShowResponseDataFromJSON, CreateListingBulkAttachShowResponseDataToJSON } from './CreateListingBulkAttachShowResponseData.ts';
export interface CreateListingBulkAttachShowResponse {
	data: CreateListingBulkAttachShowResponseData;
}
export function CreateListingBulkAttachShowResponseFromJSON(json: any): CreateListingBulkAttachShowResponse {
	return CreateListingBulkAttachShowResponseFromJSONTyped(json, false);
}
export function CreateListingBulkAttachShowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAttachShowResponse {
	if (json == null) return json;
	return {
		'data': CreateListingBulkAttachShowResponseDataFromJSON(json['data']),
	};
}
export function CreateListingBulkAttachShowResponseToJSON(value?: CreateListingBulkAttachShowResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingBulkAttachShowResponseDataToJSON(value.data),
	};
}
