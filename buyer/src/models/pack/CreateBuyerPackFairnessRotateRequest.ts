export interface CreateBuyerPackFairnessRotateRequest {
	clientSeed?: string | null;
}
export function CreateBuyerPackFairnessRotateRequestFromJSON(json: any): CreateBuyerPackFairnessRotateRequest {
	return CreateBuyerPackFairnessRotateRequestFromJSONTyped(json, false);
}
export function CreateBuyerPackFairnessRotateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackFairnessRotateRequest {
	if (json == null) return json;
	return {
		'clientSeed': json['clientSeed'] ?? undefined,
	};
}
export function CreateBuyerPackFairnessRotateRequestToJSON(value?: CreateBuyerPackFairnessRotateRequest | null): any {
	if (value == null) return value;
	return {
		'clientSeed': value.clientSeed,
	};
}
