import { ListingProposalResponseData, ListingProposalResponseDataFromJSON, ListingProposalResponseDataToJSON } from './ListingProposalResponseData.ts';
export interface ListingProposalResponse {
	data: ListingProposalResponseData;
}
export function ListingProposalResponseFromJSON(json: any): ListingProposalResponse {
	return ListingProposalResponseFromJSONTyped(json, false);
}
export function ListingProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponse {
	if (json == null) return json;
	return {
		'data': ListingProposalResponseDataFromJSON(json['data']),
	};
}
export function ListingProposalResponseToJSON(value?: ListingProposalResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListingProposalResponseDataToJSON(value.data),
	};
}
