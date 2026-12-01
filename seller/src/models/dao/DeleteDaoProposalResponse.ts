import { WithdrawnObject, WithdrawnObjectFromJSON, WithdrawnObjectToJSON } from '../common/WithdrawnObject.ts';
export interface DeleteDaoProposalResponse {
	data: WithdrawnObject;
}
export function DeleteDaoProposalResponseFromJSON(json: any): DeleteDaoProposalResponse {
	return DeleteDaoProposalResponseFromJSONTyped(json, false);
}
export function DeleteDaoProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDaoProposalResponse {
	if (json == null) return json;
	return {
		'data': WithdrawnObjectFromJSON(json['data']),
	};
}
export function DeleteDaoProposalResponseToJSON(value?: DeleteDaoProposalResponse | null): any {
	if (value == null) return value;
	return {
		'data': WithdrawnObjectToJSON(value.data),
	};
}
