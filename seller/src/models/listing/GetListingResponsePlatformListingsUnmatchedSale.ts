export interface GetListingResponsePlatformListingsUnmatchedSale {
	reason: GetListingResponsePlatformListingsUnmatchedSaleReasonEnum;
	at: string;
	platformOrderId?: string | null;
	/** How many of the seller's listings matched equally (ambiguous only). */
	candidateCount?: number | null;
}
export enum GetListingResponsePlatformListingsUnmatchedSaleReasonEnum {
	UnknownListing = 'unknown_listing',
	NoIdentifierMatch = 'no_identifier_match',
	Ambiguous = 'ambiguous'
}
export function GetListingResponsePlatformListingsUnmatchedSaleFromJSON(json: any): GetListingResponsePlatformListingsUnmatchedSale {
	return GetListingResponsePlatformListingsUnmatchedSaleFromJSONTyped(json, false);
}
export function GetListingResponsePlatformListingsUnmatchedSaleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingResponsePlatformListingsUnmatchedSale {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'at': json['at'],
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'candidateCount': json['candidateCount'] ?? undefined,
	};
}
export function GetListingResponsePlatformListingsUnmatchedSaleToJSON(value?: GetListingResponsePlatformListingsUnmatchedSale | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'at': value.at,
		'platformOrderId': value.platformOrderId,
		'candidateCount': value.candidateCount,
	};
}
