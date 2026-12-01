import { CreateListingIssueDismissResponseData, CreateListingIssueDismissResponseDataFromJSON, CreateListingIssueDismissResponseDataToJSON } from './CreateListingIssueDismissResponseData.ts';
export interface CreateListingIssueDismissResponse {
	data: CreateListingIssueDismissResponseData;
}
export function CreateListingIssueDismissResponseFromJSON(json: any): CreateListingIssueDismissResponse {
	return CreateListingIssueDismissResponseFromJSONTyped(json, false);
}
export function CreateListingIssueDismissResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueDismissResponse {
	if (json == null) return json;
	return {
		'data': CreateListingIssueDismissResponseDataFromJSON(json['data']),
	};
}
export function CreateListingIssueDismissResponseToJSON(value?: CreateListingIssueDismissResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingIssueDismissResponseDataToJSON(value.data),
	};
}
