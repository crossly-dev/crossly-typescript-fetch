export interface CreateDaoProposalVoteRequest {
	subjectId: string;
	choice: CreateDaoProposalVoteRequestChoiceEnum;
	reason?: string;
}
export enum CreateDaoProposalVoteRequestChoiceEnum {
	For = 'for',
	Against = 'against',
	Abstain = 'abstain'
}
export function CreateDaoProposalVoteRequestFromJSON(json: any): CreateDaoProposalVoteRequest {
	return CreateDaoProposalVoteRequestFromJSONTyped(json, false);
}
export function CreateDaoProposalVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'choice': json['choice'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateDaoProposalVoteRequestToJSON(value?: CreateDaoProposalVoteRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'choice': value.choice,
		'reason': value.reason,
	};
}
