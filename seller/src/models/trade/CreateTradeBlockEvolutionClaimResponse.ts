export interface CreateTradeBlockEvolutionClaimResponse {
	ownershipId: string;
	cosmeticId: string;
}
export function CreateTradeBlockEvolutionClaimResponseFromJSON(json: any): CreateTradeBlockEvolutionClaimResponse {
	return CreateTradeBlockEvolutionClaimResponseFromJSONTyped(json, false);
}
export function CreateTradeBlockEvolutionClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionClaimResponse {
	if (json == null) return json;
	return {
		'ownershipId': json['ownershipId'],
		'cosmeticId': json['cosmeticId'],
	};
}
export function CreateTradeBlockEvolutionClaimResponseToJSON(value?: CreateTradeBlockEvolutionClaimResponse | null): any {
	if (value == null) return value;
	return {
		'ownershipId': value.ownershipId,
		'cosmeticId': value.cosmeticId,
	};
}
