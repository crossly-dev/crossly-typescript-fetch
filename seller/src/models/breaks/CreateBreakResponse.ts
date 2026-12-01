import { IdResponse, IdResponseFromJSON, IdResponseToJSON } from '../common/IdResponse.ts';
export interface CreateBreakResponse {
	data: IdResponse;
}
export function CreateBreakResponseFromJSON(json: any): CreateBreakResponse {
	return CreateBreakResponseFromJSONTyped(json, false);
}
export function CreateBreakResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakResponse {
	if (json == null) return json;
	return {
		'data': IdResponseFromJSON(json['data']),
	};
}
export function CreateBreakResponseToJSON(value?: CreateBreakResponse | null): any {
	if (value == null) return value;
	return {
		'data': IdResponseToJSON(value.data),
	};
}
