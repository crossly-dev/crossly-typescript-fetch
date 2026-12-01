import { CreateListingPublishTaskRetryResponseData, CreateListingPublishTaskRetryResponseDataFromJSON, CreateListingPublishTaskRetryResponseDataToJSON } from './CreateListingPublishTaskRetryResponseData.ts';
export interface CreateListingPublishTaskRetryResponse {
	data: CreateListingPublishTaskRetryResponseData;
}
export function CreateListingPublishTaskRetryResponseFromJSON(json: any): CreateListingPublishTaskRetryResponse {
	return CreateListingPublishTaskRetryResponseFromJSONTyped(json, false);
}
export function CreateListingPublishTaskRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryResponse {
	if (json == null) return json;
	return {
		'data': CreateListingPublishTaskRetryResponseDataFromJSON(json['data']),
	};
}
export function CreateListingPublishTaskRetryResponseToJSON(value?: CreateListingPublishTaskRetryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingPublishTaskRetryResponseDataToJSON(value.data),
	};
}
