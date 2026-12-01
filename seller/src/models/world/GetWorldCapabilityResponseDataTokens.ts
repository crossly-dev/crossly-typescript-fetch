export interface GetWorldCapabilityResponseDataTokens {
	chain: string;
	contract: string;
	tokenId: string;
	/** A stable row id for this holding (token row; COSM ownership / mint): what a home `token` ref names. */
	refId: string;
	name?: string | null;
	imageUrl?: string | null;
	collectionName?: string | null;
	capabilities: Array<{ [key: string]: any; }>;
}
export function GetWorldCapabilityResponseDataTokensFromJSON(json: any): GetWorldCapabilityResponseDataTokens {
	return GetWorldCapabilityResponseDataTokensFromJSONTyped(json, false);
}
export function GetWorldCapabilityResponseDataTokensFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityResponseDataTokens {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'refId': json['refId'],
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'capabilities': json['capabilities'],
	};
}
export function GetWorldCapabilityResponseDataTokensToJSON(value?: GetWorldCapabilityResponseDataTokens | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'refId': value.refId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'collectionName': value.collectionName,
		'capabilities': value.capabilities,
	};
}
