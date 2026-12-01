export interface CreateDaoProposalOpenRequest {
	subjectId: string;
	votingDays?: number;
}
export function CreateDaoProposalOpenRequestFromJSON(json: any): CreateDaoProposalOpenRequest {
	return CreateDaoProposalOpenRequestFromJSONTyped(json, false);
}
export function CreateDaoProposalOpenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalOpenRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'votingDays': json['votingDays'] ?? undefined,
	};
}
export function CreateDaoProposalOpenRequestToJSON(value?: CreateDaoProposalOpenRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'votingDays': value.votingDays,
	};
}
