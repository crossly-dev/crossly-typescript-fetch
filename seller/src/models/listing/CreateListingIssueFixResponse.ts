import { CreateListingIssueFixResponseData, CreateListingIssueFixResponseDataFromJSON, CreateListingIssueFixResponseDataToJSON } from './CreateListingIssueFixResponseData.ts';
export interface CreateListingIssueFixResponse {
	data: CreateListingIssueFixResponseData;
}
export function CreateListingIssueFixResponseFromJSON(json: any): CreateListingIssueFixResponse {
	return CreateListingIssueFixResponseFromJSONTyped(json, false);
}
export function CreateListingIssueFixResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueFixResponse {
	if (json == null) return json;
	return {
		'data': CreateListingIssueFixResponseDataFromJSON(json['data']),
	};
}
export function CreateListingIssueFixResponseToJSON(value?: CreateListingIssueFixResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingIssueFixResponseDataToJSON(value.data),
	};
}
