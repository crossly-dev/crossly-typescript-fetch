import { CreateTcgPackOpenResponseData, CreateTcgPackOpenResponseDataFromJSON, CreateTcgPackOpenResponseDataToJSON } from './CreateTcgPackOpenResponseData.ts';
export interface CreateTcgPackOpenResponse {
	data: CreateTcgPackOpenResponseData;
}
export function CreateTcgPackOpenResponseFromJSON(json: any): CreateTcgPackOpenResponse {
	return CreateTcgPackOpenResponseFromJSONTyped(json, false);
}
export function CreateTcgPackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgPackOpenResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgPackOpenResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgPackOpenResponseToJSON(value?: CreateTcgPackOpenResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgPackOpenResponseDataToJSON(value.data),
	};
}
