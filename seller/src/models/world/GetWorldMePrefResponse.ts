import { UpdateWorldMePrefRequest, UpdateWorldMePrefRequestFromJSON, UpdateWorldMePrefRequestToJSON } from './UpdateWorldMePrefRequest.ts';
export interface GetWorldMePrefResponse {
	data: UpdateWorldMePrefRequest;
}
export function GetWorldMePrefResponseFromJSON(json: any): GetWorldMePrefResponse {
	return GetWorldMePrefResponseFromJSONTyped(json, false);
}
export function GetWorldMePrefResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMePrefResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldMePrefRequestFromJSON(json['data']),
	};
}
export function GetWorldMePrefResponseToJSON(value?: GetWorldMePrefResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldMePrefRequestToJSON(value.data),
	};
}
