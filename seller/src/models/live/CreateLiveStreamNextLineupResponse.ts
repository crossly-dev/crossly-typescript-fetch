import { CreateLiveStreamNextLineupResponseData, CreateLiveStreamNextLineupResponseDataFromJSON, CreateLiveStreamNextLineupResponseDataToJSON } from './CreateLiveStreamNextLineupResponseData.ts';
export interface CreateLiveStreamNextLineupResponse {
	data: CreateLiveStreamNextLineupResponseData;
}
export function CreateLiveStreamNextLineupResponseFromJSON(json: any): CreateLiveStreamNextLineupResponse {
	return CreateLiveStreamNextLineupResponseFromJSONTyped(json, false);
}
export function CreateLiveStreamNextLineupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamNextLineupResponse {
	if (json == null) return json;
	return {
		'data': CreateLiveStreamNextLineupResponseDataFromJSON(json['data']),
	};
}
export function CreateLiveStreamNextLineupResponseToJSON(value?: CreateLiveStreamNextLineupResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateLiveStreamNextLineupResponseDataToJSON(value.data),
	};
}
