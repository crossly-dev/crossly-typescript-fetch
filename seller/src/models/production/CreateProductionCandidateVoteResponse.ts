export interface CreateProductionCandidateVoteResponse {
	votes: number;
	mine: boolean;
}
export function CreateProductionCandidateVoteResponseFromJSON(json: any): CreateProductionCandidateVoteResponse {
	return CreateProductionCandidateVoteResponseFromJSONTyped(json, false);
}
export function CreateProductionCandidateVoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateVoteResponse {
	if (json == null) return json;
	return {
		'votes': json['votes'],
		'mine': json['mine'],
	};
}
export function CreateProductionCandidateVoteResponseToJSON(value?: CreateProductionCandidateVoteResponse | null): any {
	if (value == null) return value;
	return {
		'votes': value.votes,
		'mine': value.mine,
	};
}
