import { CreateDaoProposalVoteResponseData, CreateDaoProposalVoteResponseDataFromJSON, CreateDaoProposalVoteResponseDataToJSON } from './CreateDaoProposalVoteResponseData.ts';
export interface CreateDaoProposalVoteResponse {
	data: CreateDaoProposalVoteResponseData;
}
export function CreateDaoProposalVoteResponseFromJSON(json: any): CreateDaoProposalVoteResponse {
	return CreateDaoProposalVoteResponseFromJSONTyped(json, false);
}
export function CreateDaoProposalVoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteResponse {
	if (json == null) return json;
	return {
		'data': CreateDaoProposalVoteResponseDataFromJSON(json['data']),
	};
}
export function CreateDaoProposalVoteResponseToJSON(value?: CreateDaoProposalVoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDaoProposalVoteResponseDataToJSON(value.data),
	};
}
