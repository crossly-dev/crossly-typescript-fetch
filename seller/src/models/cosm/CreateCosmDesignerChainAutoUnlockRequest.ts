export interface CreateCosmDesignerChainAutoUnlockRequest {
	cosmeticId: string;
	subjectId: string;
	enabled: boolean;
}
export function CreateCosmDesignerChainAutoUnlockRequestFromJSON(json: any): CreateCosmDesignerChainAutoUnlockRequest {
	return CreateCosmDesignerChainAutoUnlockRequestFromJSONTyped(json, false);
}
export function CreateCosmDesignerChainAutoUnlockRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerChainAutoUnlockRequest {
	if (json == null) return json;
	return {
		'cosmeticId': json['cosmeticId'],
		'subjectId': json['subjectId'],
		'enabled': json['enabled'],
	};
}
export function CreateCosmDesignerChainAutoUnlockRequestToJSON(value?: CreateCosmDesignerChainAutoUnlockRequest | null): any {
	if (value == null) return value;
	return {
		'cosmeticId': value.cosmeticId,
		'subjectId': value.subjectId,
		'enabled': value.enabled,
	};
}
