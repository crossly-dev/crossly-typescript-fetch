import { CreateListingBulkAutomationResponseData, CreateListingBulkAutomationResponseDataFromJSON, CreateListingBulkAutomationResponseDataToJSON } from './CreateListingBulkAutomationResponseData.ts';
export interface CreateListingBulkAutomationResponse {
	data: CreateListingBulkAutomationResponseData;
}
export function CreateListingBulkAutomationResponseFromJSON(json: any): CreateListingBulkAutomationResponse {
	return CreateListingBulkAutomationResponseFromJSONTyped(json, false);
}
export function CreateListingBulkAutomationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponse {
	if (json == null) return json;
	return {
		'data': CreateListingBulkAutomationResponseDataFromJSON(json['data']),
	};
}
export function CreateListingBulkAutomationResponseToJSON(value?: CreateListingBulkAutomationResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingBulkAutomationResponseDataToJSON(value.data),
	};
}
