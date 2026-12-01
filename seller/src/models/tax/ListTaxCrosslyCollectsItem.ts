export interface ListTaxCrosslyCollectsItem {
	/** ISO 3166-1 alpha-2, upper case. */
	country: string;
	/** US state (upper case) for a US registration; null elsewhere. */
	state?: string | null;
	/** Stripe's registration type (`state_sales_tax`, `oss_union`, `standard`, ...). */
	type?: string | null;
	/** ISO timestamps. */
	activeFrom: string;
	expiresAt?: string | null;
}
export function ListTaxCrosslyCollectsItemFromJSON(json: any): ListTaxCrosslyCollectsItem {
	return ListTaxCrosslyCollectsItemFromJSONTyped(json, false);
}
export function ListTaxCrosslyCollectsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxCrosslyCollectsItem {
	if (json == null) return json;
	return {
		'country': json['country'],
		'state': json['state'] ?? undefined,
		'type': json['type'] ?? undefined,
		'activeFrom': json['activeFrom'],
		'expiresAt': json['expiresAt'] ?? undefined,
	};
}
export function ListTaxCrosslyCollectsItemToJSON(value?: ListTaxCrosslyCollectsItem | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
		'state': value.state,
		'type': value.type,
		'activeFrom': value.activeFrom,
		'expiresAt': value.expiresAt,
	};
}
