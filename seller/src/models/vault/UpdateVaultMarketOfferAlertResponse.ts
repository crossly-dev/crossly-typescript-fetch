export interface UpdateVaultMarketOfferAlertResponse {
	bookKey: string;
	alertCents?: number | null;
	muted: boolean;
}
export function UpdateVaultMarketOfferAlertResponseFromJSON(json: any): UpdateVaultMarketOfferAlertResponse {
	return UpdateVaultMarketOfferAlertResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketOfferAlertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketOfferAlertResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'alertCents': json['alertCents'] ?? undefined,
		'muted': json['muted'],
	};
}
export function UpdateVaultMarketOfferAlertResponseToJSON(value?: UpdateVaultMarketOfferAlertResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'alertCents': value.alertCents,
		'muted': value.muted,
	};
}
