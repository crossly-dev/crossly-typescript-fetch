import { CreateBuyerGroupBuyJoinResponseData, CreateBuyerGroupBuyJoinResponseDataFromJSON, CreateBuyerGroupBuyJoinResponseDataToJSON } from './CreateBuyerGroupBuyJoinResponseData.ts';
export interface CreateBuyerGroupBuyJoinResponse {
	data: CreateBuyerGroupBuyJoinResponseData;
}
export function CreateBuyerGroupBuyJoinResponseFromJSON(json: any): CreateBuyerGroupBuyJoinResponse {
	return CreateBuyerGroupBuyJoinResponseFromJSONTyped(json, false);
}
export function CreateBuyerGroupBuyJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGroupBuyJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerGroupBuyJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerGroupBuyJoinResponseToJSON(value?: CreateBuyerGroupBuyJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerGroupBuyJoinResponseDataToJSON(value.data),
	};
}
