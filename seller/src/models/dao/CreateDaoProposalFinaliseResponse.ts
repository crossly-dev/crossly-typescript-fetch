import { CreateDaoProposalFinaliseResponseData, CreateDaoProposalFinaliseResponseDataFromJSON, CreateDaoProposalFinaliseResponseDataToJSON } from './CreateDaoProposalFinaliseResponseData.ts';
export interface CreateDaoProposalFinaliseResponse {
	data: CreateDaoProposalFinaliseResponseData;
}
export function CreateDaoProposalFinaliseResponseFromJSON(json: any): CreateDaoProposalFinaliseResponse {
	return CreateDaoProposalFinaliseResponseFromJSONTyped(json, false);
}
export function CreateDaoProposalFinaliseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalFinaliseResponse {
	if (json == null) return json;
	return {
		'data': CreateDaoProposalFinaliseResponseDataFromJSON(json['data']),
	};
}
export function CreateDaoProposalFinaliseResponseToJSON(value?: CreateDaoProposalFinaliseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDaoProposalFinaliseResponseDataToJSON(value.data),
	};
}
