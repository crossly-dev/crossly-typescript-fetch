export interface CreateVaultMarketDonationResponse {
	id: string;
	markCents?: number | null;
}
export function CreateVaultMarketDonationResponseFromJSON(json: any): CreateVaultMarketDonationResponse {
	return CreateVaultMarketDonationResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketDonationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDonationResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'markCents': json['markCents'] ?? undefined,
	};
}
export function CreateVaultMarketDonationResponseToJSON(value?: CreateVaultMarketDonationResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'markCents': value.markCents,
	};
}
