import { CreateGroupBuyExtendResponseData, CreateGroupBuyExtendResponseDataFromJSON, CreateGroupBuyExtendResponseDataToJSON } from './CreateGroupBuyExtendResponseData.ts';
export interface CreateGroupBuyExtendResponse {
	data: CreateGroupBuyExtendResponseData;
}
export function CreateGroupBuyExtendResponseFromJSON(json: any): CreateGroupBuyExtendResponse {
	return CreateGroupBuyExtendResponseFromJSONTyped(json, false);
}
export function CreateGroupBuyExtendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyExtendResponse {
	if (json == null) return json;
	return {
		'data': CreateGroupBuyExtendResponseDataFromJSON(json['data']),
	};
}
export function CreateGroupBuyExtendResponseToJSON(value?: CreateGroupBuyExtendResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateGroupBuyExtendResponseDataToJSON(value.data),
	};
}
