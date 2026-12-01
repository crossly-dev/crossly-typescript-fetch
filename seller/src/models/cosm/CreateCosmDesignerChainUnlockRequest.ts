export interface CreateCosmDesignerChainUnlockRequest {
	subjectId: string;
	cosmeticId: string;
}
export function CreateCosmDesignerChainUnlockRequestFromJSON(json: any): CreateCosmDesignerChainUnlockRequest {
	return CreateCosmDesignerChainUnlockRequestFromJSONTyped(json, false);
}
export function CreateCosmDesignerChainUnlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainUnlockRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'cosmeticId': json['cosmeticId'],
	};
}
export function CreateCosmDesignerChainUnlockRequestToJSON(value?: CreateCosmDesignerChainUnlockRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'cosmeticId': value.cosmeticId,
	};
}
