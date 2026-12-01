export interface CreateCosmDesignerMaterialiseConfirmResponseData {
	mintAddress: string;
	ownershipVoided: boolean;
}
export function CreateCosmDesignerMaterialiseConfirmResponseDataFromJSON(json: any): CreateCosmDesignerMaterialiseConfirmResponseData {
	return CreateCosmDesignerMaterialiseConfirmResponseDataFromJSONTyped(json, false);
}
export function CreateCosmDesignerMaterialiseConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseConfirmResponseData {
	if (json == null) return json;
	return {
		'mintAddress': json['mintAddress'],
		'ownershipVoided': json['ownershipVoided'],
	};
}
export function CreateCosmDesignerMaterialiseConfirmResponseDataToJSON(value?: CreateCosmDesignerMaterialiseConfirmResponseData | null): any {
	if (value == null) return value;
	return {
		'mintAddress': value.mintAddress,
		'ownershipVoided': value.ownershipVoided,
	};
}
