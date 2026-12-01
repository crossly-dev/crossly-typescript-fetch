import { CreateDaoProposalVetoResponseData, CreateDaoProposalVetoResponseDataFromJSON, CreateDaoProposalVetoResponseDataToJSON } from './CreateDaoProposalVetoResponseData.ts';
export interface CreateDaoProposalVetoResponse {
	data: CreateDaoProposalVetoResponseData;
}
export function CreateDaoProposalVetoResponseFromJSON(json: any): CreateDaoProposalVetoResponse {
	return CreateDaoProposalVetoResponseFromJSONTyped(json, false);
}
export function CreateDaoProposalVetoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVetoResponse {
	if (json == null) return json;
	return {
		'data': CreateDaoProposalVetoResponseDataFromJSON(json['data']),
	};
}
export function CreateDaoProposalVetoResponseToJSON(value?: CreateDaoProposalVetoResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDaoProposalVetoResponseDataToJSON(value.data),
	};
}
