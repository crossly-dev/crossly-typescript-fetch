import { CreateTcgCreatorGamePackOpenResponseData, CreateTcgCreatorGamePackOpenResponseDataFromJSON, CreateTcgCreatorGamePackOpenResponseDataToJSON } from './CreateTcgCreatorGamePackOpenResponseData.ts';
export interface CreateTcgCreatorGamePackOpenResponse {
	data: CreateTcgCreatorGamePackOpenResponseData;
}
export function CreateTcgCreatorGamePackOpenResponseFromJSON(json: any): CreateTcgCreatorGamePackOpenResponse {
	return CreateTcgCreatorGamePackOpenResponseFromJSONTyped(json, false);
}
export function CreateTcgCreatorGamePackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGamePackOpenResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgCreatorGamePackOpenResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgCreatorGamePackOpenResponseToJSON(value?: CreateTcgCreatorGamePackOpenResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgCreatorGamePackOpenResponseDataToJSON(value.data),
	};
}
