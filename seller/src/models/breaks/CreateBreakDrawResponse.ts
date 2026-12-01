import { CreateBreakDrawResponseData, CreateBreakDrawResponseDataFromJSON, CreateBreakDrawResponseDataToJSON } from './CreateBreakDrawResponseData.ts';
export interface CreateBreakDrawResponse {
	data: CreateBreakDrawResponseData;
}
export function CreateBreakDrawResponseFromJSON(json: any): CreateBreakDrawResponse {
	return CreateBreakDrawResponseFromJSONTyped(json, false);
}
export function CreateBreakDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakDrawResponse {
	if (json == null) return json;
	return {
		'data': CreateBreakDrawResponseDataFromJSON(json['data']),
	};
}
export function CreateBreakDrawResponseToJSON(value?: CreateBreakDrawResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBreakDrawResponseDataToJSON(value.data),
	};
}
