export interface CreateListingProposalApplyRequest {
	itemIds?: Array<string>;
	all?: boolean;
}
export function CreateListingProposalApplyRequestFromJSON(json: any): CreateListingProposalApplyRequest {
	return CreateListingProposalApplyRequestFromJSONTyped(json, false);
}
export function CreateListingProposalApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyRequest {
	if (json == null) return json;
	return {
		'itemIds': json['itemIds'] ?? undefined,
		'all': json['all'] ?? undefined,
	};
}
export function CreateListingProposalApplyRequestToJSON(value?: CreateListingProposalApplyRequest | null): any {
	if (value == null) return value;
	return {
		'itemIds': value.itemIds,
		'all': value.all,
	};
}
