import { CreateWorldExperienceBadgeResponseData, CreateWorldExperienceBadgeResponseDataFromJSON, CreateWorldExperienceBadgeResponseDataToJSON } from './CreateWorldExperienceBadgeResponseData.ts';
export interface CreateWorldExperienceBadgeResponse {
	data: CreateWorldExperienceBadgeResponseData;
}
export function CreateWorldExperienceBadgeResponseFromJSON(json: any): CreateWorldExperienceBadgeResponse {
	return CreateWorldExperienceBadgeResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceBadgeResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceBadgeResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceBadgeResponseToJSON(value?: CreateWorldExperienceBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceBadgeResponseDataToJSON(value.data),
	};
}
