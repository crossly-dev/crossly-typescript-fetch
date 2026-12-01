/** The store's rules (Settings › Shipping › Protection). */
export interface GetOrderShippingProtectionResponseDefaults {
	/** Insure every order whose total is at least this (cents); null = never insure by default. */
	insureOverCents?: number | null;
	/** Ask for a signature on every order whose total is at least this (cents); null = never by default. */
	signatureOverCents?: number | null;
	/** The signature that rule asks for. */
	signatureType: GetOrderShippingProtectionResponseDefaultsSignatureTypeEnum;
}
export enum GetOrderShippingProtectionResponseDefaultsSignatureTypeEnum {
	Standard = 'standard',
	Adult = 'adult'
}
export function GetOrderShippingProtectionResponseDefaultsFromJSON(json: any): GetOrderShippingProtectionResponseDefaults {
	return GetOrderShippingProtectionResponseDefaultsFromJSONTyped(json, false);
}
export function GetOrderShippingProtectionResponseDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShippingProtectionResponseDefaults {
	if (json == null) return json;
	return {
		'insureOverCents': json['insureOverCents'] ?? undefined,
		'signatureOverCents': json['signatureOverCents'] ?? undefined,
		'signatureType': json['signatureType'],
	};
}
export function GetOrderShippingProtectionResponseDefaultsToJSON(value?: GetOrderShippingProtectionResponseDefaults | null): any {
	if (value == null) return value;
	return {
		'insureOverCents': value.insureOverCents,
		'signatureOverCents': value.signatureOverCents,
		'signatureType': value.signatureType,
	};
}
