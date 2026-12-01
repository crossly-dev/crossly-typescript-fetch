import { CreateListingDelistOutcomeRetryResponseData, CreateListingDelistOutcomeRetryResponseDataFromJSON, CreateListingDelistOutcomeRetryResponseDataToJSON } from './CreateListingDelistOutcomeRetryResponseData.ts';
export interface CreateListingDelistOutcomeRetryResponse {
	data: CreateListingDelistOutcomeRetryResponseData;
}
export function CreateListingDelistOutcomeRetryResponseFromJSON(json: any): CreateListingDelistOutcomeRetryResponse {
	return CreateListingDelistOutcomeRetryResponseFromJSONTyped(json, false);
}
export function CreateListingDelistOutcomeRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDelistOutcomeRetryResponse {
	if (json == null) return json;
	return {
		'data': CreateListingDelistOutcomeRetryResponseDataFromJSON(json['data']),
	};
}
export function CreateListingDelistOutcomeRetryResponseToJSON(value?: CreateListingDelistOutcomeRetryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingDelistOutcomeRetryResponseDataToJSON(value.data),
	};
}
