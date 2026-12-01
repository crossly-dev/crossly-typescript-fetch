import { GetDaoProposalTallyResponseData, GetDaoProposalTallyResponseDataFromJSON, GetDaoProposalTallyResponseDataToJSON } from './GetDaoProposalTallyResponseData.ts';
export interface GetDaoProposalTallyResponse {
	data: GetDaoProposalTallyResponseData;
}
export function GetDaoProposalTallyResponseFromJSON(json: any): GetDaoProposalTallyResponse {
	return GetDaoProposalTallyResponseFromJSONTyped(json, false);
}
export function GetDaoProposalTallyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoProposalTallyResponse {
	if (json == null) return json;
	return {
		'data': GetDaoProposalTallyResponseDataFromJSON(json['data']),
	};
}
export function GetDaoProposalTallyResponseToJSON(value?: GetDaoProposalTallyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDaoProposalTallyResponseDataToJSON(value.data),
	};
}
