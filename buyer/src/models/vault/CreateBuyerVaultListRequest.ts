export interface CreateBuyerVaultListRequest {
	priceCents: number;
	expiresInDays?: number;
}
export function CreateBuyerVaultListRequestFromJSON(json: any): CreateBuyerVaultListRequest {
	return CreateBuyerVaultListRequestFromJSONTyped(json, false);
}
export function CreateBuyerVaultListRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListRequest {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'expiresInDays': json['expiresInDays'] ?? undefined,
	};
}
export function CreateBuyerVaultListRequestToJSON(value?: CreateBuyerVaultListRequest | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'expiresInDays': value.expiresInDays,
	};
}
