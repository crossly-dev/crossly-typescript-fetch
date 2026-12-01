export interface CreateVaultMarketP2pOfferRequest {
	principalCents: number;
	aprBps: number;
	/** Lend against any unit of this item (book key: variantId:condition:gradeKey)… */
	bookKey?: string | null;
	/** …or against this one unit. Exactly one of the two. */
	vaultItemId?: string | null;
	maxLoans?: number;
	expiresInDays?: number | null;
	note?: string | null;
}
export function CreateVaultMarketP2pOfferRequestFromJSON(json: any): CreateVaultMarketP2pOfferRequest {
	return CreateVaultMarketP2pOfferRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketP2pOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pOfferRequest {
	if (json == null) return json;
	return {
		'principalCents': json['principalCents'],
		'aprBps': json['aprBps'],
		'bookKey': json['bookKey'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'maxLoans': json['maxLoans'] ?? undefined,
		'expiresInDays': json['expiresInDays'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateVaultMarketP2pOfferRequestToJSON(value?: CreateVaultMarketP2pOfferRequest | null): any {
	if (value == null) return value;
	return {
		'principalCents': value.principalCents,
		'aprBps': value.aprBps,
		'bookKey': value.bookKey,
		'vaultItemId': value.vaultItemId,
		'maxLoans': value.maxLoans,
		'expiresInDays': value.expiresInDays,
		'note': value.note,
	};
}
