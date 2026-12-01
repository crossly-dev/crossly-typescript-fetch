import { CreateTcgCreatorGameCheckResponseData, CreateTcgCreatorGameCheckResponseDataFromJSON, CreateTcgCreatorGameCheckResponseDataToJSON } from './CreateTcgCreatorGameCheckResponseData.ts';
export interface CreateTcgCreatorGameCheckResponse {
	data: CreateTcgCreatorGameCheckResponseData;
}
export function CreateTcgCreatorGameCheckResponseFromJSON(json: any): CreateTcgCreatorGameCheckResponse {
	return CreateTcgCreatorGameCheckResponseFromJSONTyped(json, false);
}
export function CreateTcgCreatorGameCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgCreatorGameCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgCreatorGameCheckResponseToJSON(value?: CreateTcgCreatorGameCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgCreatorGameCheckResponseDataToJSON(value.data),
	};
}
