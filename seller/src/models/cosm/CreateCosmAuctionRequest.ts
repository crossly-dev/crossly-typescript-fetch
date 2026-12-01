export interface CreateCosmAuctionRequest {
	subjectId: string;
	ownershipId: string;
	/** Base units, as a string. See the module docblock. */
	askBaseUnits: string;
	expiresAt?: string;
}
export function CreateCosmAuctionRequestFromJSON(json: any): CreateCosmAuctionRequest {
	return CreateCosmAuctionRequestFromJSONTyped(json, false);
}
export function CreateCosmAuctionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAuctionRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'ownershipId': json['ownershipId'],
		'askBaseUnits': json['askBaseUnits'],
		'expiresAt': json['expiresAt'] ?? undefined,
	};
}
export function CreateCosmAuctionRequestToJSON(value?: CreateCosmAuctionRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'ownershipId': value.ownershipId,
		'askBaseUnits': value.askBaseUnits,
		'expiresAt': value.expiresAt,
	};
}
