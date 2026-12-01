import { CreateWorldContestJoinResponseData, CreateWorldContestJoinResponseDataFromJSON, CreateWorldContestJoinResponseDataToJSON } from './CreateWorldContestJoinResponseData.ts';
export interface CreateWorldContestJoinResponse {
	data: CreateWorldContestJoinResponseData;
}
export function CreateWorldContestJoinResponseFromJSON(json: any): CreateWorldContestJoinResponse {
	return CreateWorldContestJoinResponseFromJSONTyped(json, false);
}
export function CreateWorldContestJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestJoinResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldContestJoinResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldContestJoinResponseToJSON(value?: CreateWorldContestJoinResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldContestJoinResponseDataToJSON(value.data),
	};
}
