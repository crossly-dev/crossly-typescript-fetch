import { CreateListingProposalApplyResponseData, CreateListingProposalApplyResponseDataFromJSON, CreateListingProposalApplyResponseDataToJSON } from './CreateListingProposalApplyResponseData.ts';
export interface CreateListingProposalApplyResponse {
	data: CreateListingProposalApplyResponseData;
}
export function CreateListingProposalApplyResponseFromJSON(json: any): CreateListingProposalApplyResponse {
	return CreateListingProposalApplyResponseFromJSONTyped(json, false);
}
export function CreateListingProposalApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateListingProposalApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateListingProposalApplyResponseToJSON(value?: CreateListingProposalApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingProposalApplyResponseDataToJSON(value.data),
	};
}
