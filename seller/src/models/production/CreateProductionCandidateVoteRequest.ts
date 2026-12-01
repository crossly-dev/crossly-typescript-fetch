export interface CreateProductionCandidateVoteRequest {
	support: boolean;
}
export function CreateProductionCandidateVoteRequestFromJSON(json: any): CreateProductionCandidateVoteRequest {
	return CreateProductionCandidateVoteRequestFromJSONTyped(json, false);
}
export function CreateProductionCandidateVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateVoteRequest {
	if (json == null) return json;
	return {
		'support': json['support'],
	};
}
export function CreateProductionCandidateVoteRequestToJSON(value?: CreateProductionCandidateVoteRequest | null): any {
	if (value == null) return value;
	return {
		'support': value.support,
	};
}
