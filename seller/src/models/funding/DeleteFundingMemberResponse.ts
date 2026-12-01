import { DeleteFundingMemberResponseData, DeleteFundingMemberResponseDataFromJSON, DeleteFundingMemberResponseDataToJSON } from './DeleteFundingMemberResponseData.ts';
export interface DeleteFundingMemberResponse {
	data: DeleteFundingMemberResponseData;
}
export function DeleteFundingMemberResponseFromJSON(json: any): DeleteFundingMemberResponse {
	return DeleteFundingMemberResponseFromJSONTyped(json, false);
}
export function DeleteFundingMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteFundingMemberResponse {
	if (json == null) return json;
	return {
		'data': DeleteFundingMemberResponseDataFromJSON(json['data']),
	};
}
export function DeleteFundingMemberResponseToJSON(value?: DeleteFundingMemberResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteFundingMemberResponseDataToJSON(value.data),
	};
}
