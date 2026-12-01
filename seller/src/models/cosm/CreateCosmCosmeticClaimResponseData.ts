export interface CreateCosmCosmeticClaimResponseData {
	granted: boolean;
	ownershipId?: string | null;
	editionNumber?: number | null;
	bound: boolean;
	tenureDays: number;
	requiredDays: number;
}
export function CreateCosmCosmeticClaimResponseDataFromJSON(json: any): CreateCosmCosmeticClaimResponseData {
	return CreateCosmCosmeticClaimResponseDataFromJSONTyped(json, false);
}
export function CreateCosmCosmeticClaimResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticClaimResponseData {
	if (json == null) return json;
	return {
		'granted': json['granted'],
		'ownershipId': json['ownershipId'] ?? undefined,
		'editionNumber': json['editionNumber'] ?? undefined,
		'bound': json['bound'],
		'tenureDays': json['tenureDays'],
		'requiredDays': json['requiredDays'],
	};
}
export function CreateCosmCosmeticClaimResponseDataToJSON(value?: CreateCosmCosmeticClaimResponseData | null): any {
	if (value == null) return value;
	return {
		'granted': value.granted,
		'ownershipId': value.ownershipId,
		'editionNumber': value.editionNumber,
		'bound': value.bound,
		'tenureDays': value.tenureDays,
		'requiredDays': value.requiredDays,
	};
}
