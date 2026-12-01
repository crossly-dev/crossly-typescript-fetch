import { CreateCosmDesignerMaterialiseResponseData, CreateCosmDesignerMaterialiseResponseDataFromJSON, CreateCosmDesignerMaterialiseResponseDataToJSON } from './CreateCosmDesignerMaterialiseResponseData.ts';
export interface CreateCosmDesignerMaterialiseResponse {
	data: CreateCosmDesignerMaterialiseResponseData;
}
export function CreateCosmDesignerMaterialiseResponseFromJSON(json: any): CreateCosmDesignerMaterialiseResponse {
	return CreateCosmDesignerMaterialiseResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerMaterialiseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerMaterialiseResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerMaterialiseResponseToJSON(value?: CreateCosmDesignerMaterialiseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerMaterialiseResponseDataToJSON(value.data),
	};
}
