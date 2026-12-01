import { CreateGroupBuyCloseResponseData, CreateGroupBuyCloseResponseDataFromJSON, CreateGroupBuyCloseResponseDataToJSON } from './CreateGroupBuyCloseResponseData.ts';
export interface CreateGroupBuyCloseResponse {
	data: CreateGroupBuyCloseResponseData;
}
export function CreateGroupBuyCloseResponseFromJSON(json: any): CreateGroupBuyCloseResponse {
	return CreateGroupBuyCloseResponseFromJSONTyped(json, false);
}
export function CreateGroupBuyCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCloseResponse {
	if (json == null) return json;
	return {
		'data': CreateGroupBuyCloseResponseDataFromJSON(json['data']),
	};
}
export function CreateGroupBuyCloseResponseToJSON(value?: CreateGroupBuyCloseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateGroupBuyCloseResponseDataToJSON(value.data),
	};
}
