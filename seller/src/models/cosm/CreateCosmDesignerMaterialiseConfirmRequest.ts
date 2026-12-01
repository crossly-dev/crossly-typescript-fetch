export interface CreateCosmDesignerMaterialiseConfirmRequest {
	mintRequestId: string;
	mintAddress: string;
	txSig: string;
}
export function CreateCosmDesignerMaterialiseConfirmRequestFromJSON(json: any): CreateCosmDesignerMaterialiseConfirmRequest {
	return CreateCosmDesignerMaterialiseConfirmRequestFromJSONTyped(json, false);
}
export function CreateCosmDesignerMaterialiseConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerMaterialiseConfirmRequest {
	if (json == null) return json;
	return {
		'mintRequestId': json['mintRequestId'],
		'mintAddress': json['mintAddress'],
		'txSig': json['txSig'],
	};
}
export function CreateCosmDesignerMaterialiseConfirmRequestToJSON(value?: CreateCosmDesignerMaterialiseConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'mintRequestId': value.mintRequestId,
		'mintAddress': value.mintAddress,
		'txSig': value.txSig,
	};
}
