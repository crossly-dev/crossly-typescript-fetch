export interface CreateCosmFusionResponseData {
	ownershipId: string;
	cosmeticId: string;
	editionNumber?: number | null;
	burnedBaseUnits: string;
}
export function CreateCosmFusionResponseDataFromJSON(json: any): CreateCosmFusionResponseData {
	return CreateCosmFusionResponseDataFromJSONTyped(json, false);
}
export function CreateCosmFusionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmFusionResponseData {
	if (json == null) return json;
	return {
		'ownershipId': json['ownershipId'],
		'cosmeticId': json['cosmeticId'],
		'editionNumber': json['editionNumber'] ?? undefined,
		'burnedBaseUnits': json['burnedBaseUnits'],
	};
}
export function CreateCosmFusionResponseDataToJSON(value?: CreateCosmFusionResponseData | null): any {
	if (value == null) return value;
	return {
		'ownershipId': value.ownershipId,
		'cosmeticId': value.cosmeticId,
		'editionNumber': value.editionNumber,
		'burnedBaseUnits': value.burnedBaseUnits,
	};
}
