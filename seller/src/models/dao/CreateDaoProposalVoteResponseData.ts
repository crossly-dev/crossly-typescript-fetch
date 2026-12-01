export interface CreateDaoProposalVoteResponseData {
	weight: string;
	changed: boolean;
}
export function CreateDaoProposalVoteResponseDataFromJSON(json: any): CreateDaoProposalVoteResponseData {
	return CreateDaoProposalVoteResponseDataFromJSONTyped(json, false);
}
export function CreateDaoProposalVoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteResponseData {
	if (json == null) return json;
	return {
		'weight': json['weight'],
		'changed': json['changed'],
	};
}
export function CreateDaoProposalVoteResponseDataToJSON(value?: CreateDaoProposalVoteResponseData | null): any {
	if (value == null) return value;
	return {
		'weight': value.weight,
		'changed': value.changed,
	};
}
