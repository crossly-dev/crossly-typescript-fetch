import { ListDaoProposalsItem, ListDaoProposalsItemFromJSON, ListDaoProposalsItemToJSON } from './ListDaoProposalsItem.ts';
export interface CreateDaoProposalResponse {
	data: ListDaoProposalsItem;
}
export function CreateDaoProposalResponseFromJSON(json: any): CreateDaoProposalResponse {
	return CreateDaoProposalResponseFromJSONTyped(json, false);
}
export function CreateDaoProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalResponse {
	if (json == null) return json;
	return {
		'data': ListDaoProposalsItemFromJSON(json['data']),
	};
}
export function CreateDaoProposalResponseToJSON(value?: CreateDaoProposalResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDaoProposalsItemToJSON(value.data),
	};
}
