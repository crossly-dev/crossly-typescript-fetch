import { CreateCosmDesignerChainUnlockResponseData, CreateCosmDesignerChainUnlockResponseDataFromJSON, CreateCosmDesignerChainUnlockResponseDataToJSON } from './CreateCosmDesignerChainUnlockResponseData.ts';
export interface CreateCosmDesignerChainUnlockResponse {
	data: CreateCosmDesignerChainUnlockResponseData;
}
export function CreateCosmDesignerChainUnlockResponseFromJSON(json: any): CreateCosmDesignerChainUnlockResponse {
	return CreateCosmDesignerChainUnlockResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerChainUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainUnlockResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerChainUnlockResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerChainUnlockResponseToJSON(value?: CreateCosmDesignerChainUnlockResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerChainUnlockResponseDataToJSON(value.data),
	};
}
