import { CreateGroupBuyCancelResponseData, CreateGroupBuyCancelResponseDataFromJSON, CreateGroupBuyCancelResponseDataToJSON } from './CreateGroupBuyCancelResponseData.ts';
export interface CreateGroupBuyCancelResponse {
	data: CreateGroupBuyCancelResponseData;
}
export function CreateGroupBuyCancelResponseFromJSON(json: any): CreateGroupBuyCancelResponse {
	return CreateGroupBuyCancelResponseFromJSONTyped(json, false);
}
export function CreateGroupBuyCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCancelResponse {
	if (json == null) return json;
	return {
		'data': CreateGroupBuyCancelResponseDataFromJSON(json['data']),
	};
}
export function CreateGroupBuyCancelResponseToJSON(value?: CreateGroupBuyCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateGroupBuyCancelResponseDataToJSON(value.data),
	};
}
