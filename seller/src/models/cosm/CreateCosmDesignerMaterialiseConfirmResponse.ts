import { CreateCosmDesignerMaterialiseConfirmResponseData, CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON, CreateCosmDesignerMaterialiseConfirmResponseDataToJSON } from './CreateCosmDesignerMaterialiseConfirmResponseData.ts';
export interface CreateCosmDesignerMaterialiseConfirmResponse {
	data: CreateCosmDesignerMaterialiseConfirmResponseData;
}
export function CreateCosmDesignerMaterialiseConfirmResponseFromJSON(json: any): CreateCosmDesignerMaterialiseConfirmResponse {
	return CreateCosmDesignerMaterialiseConfirmResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerMaterialiseConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseConfirmResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerMaterialiseConfirmResponseToJSON(value?: CreateCosmDesignerMaterialiseConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerMaterialiseConfirmResponseDataToJSON(value.data),
	};
}
