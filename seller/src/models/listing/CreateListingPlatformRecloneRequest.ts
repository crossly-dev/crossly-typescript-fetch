export interface CreateListingPlatformRecloneRequest {
	consent: boolean;
	acceptPendingOffers?: boolean;
	returnTo?: string;
}
export function CreateListingPlatformRecloneRequestFromJSON(json: any): CreateListingPlatformRecloneRequest {
	return CreateListingPlatformRecloneRequestFromJSONTyped(json, false);
}
export function CreateListingPlatformRecloneRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformRecloneRequest {
	if (json == null) return json;
	return {
		'consent': json['consent'],
		'acceptPendingOffers': json['acceptPendingOffers'] ?? undefined,
		'returnTo': json['returnTo'] ?? undefined,
	};
}
export function CreateListingPlatformRecloneRequestToJSON(value?: CreateListingPlatformRecloneRequest | null): any {
	if (value == null) return value;
	return {
		'consent': value.consent,
		'acceptPendingOffers': value.acceptPendingOffers,
		'returnTo': value.returnTo,
	};
}
