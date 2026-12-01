import { CreateConnectionEmailCheckResponseData, CreateConnectionEmailCheckResponseDataFromJSON, CreateConnectionEmailCheckResponseDataToJSON } from './CreateConnectionEmailCheckResponseData.ts';
export interface CreateConnectionEmailCheckResponse {
	data: CreateConnectionEmailCheckResponseData;
}
export function CreateConnectionEmailCheckResponseFromJSON(json: any): CreateConnectionEmailCheckResponse {
	return CreateConnectionEmailCheckResponseFromJSONTyped(json, false);
}
export function CreateConnectionEmailCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateConnectionEmailCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateConnectionEmailCheckResponseToJSON(value?: CreateConnectionEmailCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateConnectionEmailCheckResponseDataToJSON(value.data),
	};
}
