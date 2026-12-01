import { CreateLiveStreamConnectionResponseData, CreateLiveStreamConnectionResponseDataFromJSON, CreateLiveStreamConnectionResponseDataToJSON } from './CreateLiveStreamConnectionResponseData.ts';
export interface CreateLiveStreamConnectionResponse {
	data: CreateLiveStreamConnectionResponseData;
}
export function CreateLiveStreamConnectionResponseFromJSON(json: any): CreateLiveStreamConnectionResponse {
	return CreateLiveStreamConnectionResponseFromJSONTyped(json, false);
}
export function CreateLiveStreamConnectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamConnectionResponse {
	if (json == null) return json;
	return {
		'data': CreateLiveStreamConnectionResponseDataFromJSON(json['data']),
	};
}
export function CreateLiveStreamConnectionResponseToJSON(value?: CreateLiveStreamConnectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLiveStreamConnectionResponseDataToJSON(value.data),
	};
}
