import { CreateWholesaleGroupMemberResponseData, CreateWholesaleGroupMemberResponseDataFromJSON, CreateWholesaleGroupMemberResponseDataToJSON } from './CreateWholesaleGroupMemberResponseData.ts';
export interface CreateWholesaleGroupMemberResponse {
	data: CreateWholesaleGroupMemberResponseData;
}
export function CreateWholesaleGroupMemberResponseFromJSON(json: any): CreateWholesaleGroupMemberResponse {
	return CreateWholesaleGroupMemberResponseFromJSONTyped(json, false);
}
export function CreateWholesaleGroupMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupMemberResponse {
	if (json == null) return json;
	return {
		'data': CreateWholesaleGroupMemberResponseDataFromJSON(json['data']),
	};
}
export function CreateWholesaleGroupMemberResponseToJSON(value?: CreateWholesaleGroupMemberResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWholesaleGroupMemberResponseDataToJSON(value.data),
	};
}
