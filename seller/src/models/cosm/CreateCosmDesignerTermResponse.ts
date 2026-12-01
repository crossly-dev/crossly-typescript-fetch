import { CreateCosmDesignerTermResponseData, CreateCosmDesignerTermResponseDataFromJSON, CreateCosmDesignerTermResponseDataToJSON } from './CreateCosmDesignerTermResponseData.ts';
export interface CreateCosmDesignerTermResponse {
	data: CreateCosmDesignerTermResponseData;
}
export function CreateCosmDesignerTermResponseFromJSON(json: any): CreateCosmDesignerTermResponse {
	return CreateCosmDesignerTermResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerTermResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerTermResponseToJSON(value?: CreateCosmDesignerTermResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerTermResponseDataToJSON(value.data),
	};
}
