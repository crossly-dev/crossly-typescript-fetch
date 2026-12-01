import { CreateGroupBuyMessageResponseData, CreateGroupBuyMessageResponseDataFromJSON, CreateGroupBuyMessageResponseDataToJSON } from './CreateGroupBuyMessageResponseData.ts';
export interface CreateGroupBuyMessageResponse {
	data: CreateGroupBuyMessageResponseData;
}
export function CreateGroupBuyMessageResponseFromJSON(json: any): CreateGroupBuyMessageResponse {
	return CreateGroupBuyMessageResponseFromJSONTyped(json, false);
}
export function CreateGroupBuyMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyMessageResponse {
	if (json == null) return json;
	return {
		'data': CreateGroupBuyMessageResponseDataFromJSON(json['data']),
	};
}
export function CreateGroupBuyMessageResponseToJSON(value?: CreateGroupBuyMessageResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateGroupBuyMessageResponseDataToJSON(value.data),
	};
}
