export interface CreateListingProposalRegenerateRequest {
	instructions: string;
	itemIds?: Array<string>;
}
export function CreateListingProposalRegenerateRequestFromJSON(json: any): CreateListingProposalRegenerateRequest {
	return CreateListingProposalRegenerateRequestFromJSONTyped(json, false);
}
export function CreateListingProposalRegenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRegenerateRequest {
	if (json == null) return json;
	return {
		'instructions': json['instructions'],
		'itemIds': json['itemIds'] ?? undefined,
	};
}
export function CreateListingProposalRegenerateRequestToJSON(value?: CreateListingProposalRegenerateRequest | null): any {
	if (value == null) return value;
	return {
		'instructions': value.instructions,
		'itemIds': value.itemIds,
	};
}
