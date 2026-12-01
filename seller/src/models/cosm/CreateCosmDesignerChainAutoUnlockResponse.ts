import { CreateCosmDesignerChainAutoUnlockResponseData, CreateCosmDesignerChainAutoUnlockResponseDataFromJSON, CreateCosmDesignerChainAutoUnlockResponseDataToJSON } from './CreateCosmDesignerChainAutoUnlockResponseData.ts';
export interface CreateCosmDesignerChainAutoUnlockResponse {
	data: CreateCosmDesignerChainAutoUnlockResponseData;
}
export function CreateCosmDesignerChainAutoUnlockResponseFromJSON(json: any): CreateCosmDesignerChainAutoUnlockResponse {
	return CreateCosmDesignerChainAutoUnlockResponseFromJSONTyped(json, false);
}
export function CreateCosmDesignerChainAutoUnlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmDesignerChainAutoUnlockResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmDesignerChainAutoUnlockResponseToJSON(value?: CreateCosmDesignerChainAutoUnlockResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmDesignerChainAutoUnlockResponseDataToJSON(value.data),
	};
}
