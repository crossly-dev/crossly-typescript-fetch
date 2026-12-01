import { CreateDaoProposalOpenResponseData, CreateDaoProposalOpenResponseDataFromJSON, CreateDaoProposalOpenResponseDataToJSON } from './CreateDaoProposalOpenResponseData.ts';
export interface CreateDaoProposalOpenResponse {
	data: CreateDaoProposalOpenResponseData;
}
export function CreateDaoProposalOpenResponseFromJSON(json: any): CreateDaoProposalOpenResponse {
	return CreateDaoProposalOpenResponseFromJSONTyped(json, false);
}
export function CreateDaoProposalOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalOpenResponse {
	if (json == null) return json;
	return {
		'data': CreateDaoProposalOpenResponseDataFromJSON(json['data']),
	};
}
export function CreateDaoProposalOpenResponseToJSON(value?: CreateDaoProposalOpenResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDaoProposalOpenResponseDataToJSON(value.data),
	};
}
