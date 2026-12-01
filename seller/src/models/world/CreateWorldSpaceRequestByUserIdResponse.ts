import { CreateWorldSpaceRequestByUserIdResponseData, CreateWorldSpaceRequestByUserIdResponseDataFromJSON, CreateWorldSpaceRequestByUserIdResponseDataToJSON } from './CreateWorldSpaceRequestByUserIdResponseData.ts';
export interface CreateWorldSpaceRequestByUserIdResponse {
	data: CreateWorldSpaceRequestByUserIdResponseData;
}
export function CreateWorldSpaceRequestByUserIdResponseFromJSON(json: any): CreateWorldSpaceRequestByUserIdResponse {
	return CreateWorldSpaceRequestByUserIdResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceRequestByUserIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceRequestByUserIdResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldSpaceRequestByUserIdResponseToJSON(value?: CreateWorldSpaceRequestByUserIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceRequestByUserIdResponseDataToJSON(value.data),
	};
}
