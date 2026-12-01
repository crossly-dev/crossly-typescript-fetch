import { CreateTcgCreatorGameResponseData, CreateTcgCreatorGameResponseDataFromJSON, CreateTcgCreatorGameResponseDataToJSON } from './CreateTcgCreatorGameResponseData.ts';
export interface CreateTcgCreatorGameResponse {
	data: CreateTcgCreatorGameResponseData;
}
export function CreateTcgCreatorGameResponseFromJSON(json: any): CreateTcgCreatorGameResponse {
	return CreateTcgCreatorGameResponseFromJSONTyped(json, false);
}
export function CreateTcgCreatorGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgCreatorGameResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgCreatorGameResponseToJSON(value?: CreateTcgCreatorGameResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgCreatorGameResponseDataToJSON(value.data),
	};
}
