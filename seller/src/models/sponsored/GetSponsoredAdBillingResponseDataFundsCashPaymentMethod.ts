export interface GetSponsoredAdBillingResponseDataFundsCashPaymentMethod {
	id: string;
	kind: GetSponsoredAdBillingResponseDataFundsCashPaymentMethodKindEnum;
	/** "Visa", "Chase" … */
	label: string;
	last4?: string | null;
	expires?: string | null;
}
export enum GetSponsoredAdBillingResponseDataFundsCashPaymentMethodKindEnum {
	Other = 'other',
	Card = 'card',
	Bank = 'bank'
}
export function GetSponsoredAdBillingResponseDataFundsCashPaymentMethodFromJSON(json: any): GetSponsoredAdBillingResponseDataFundsCashPaymentMethod {
	return GetSponsoredAdBillingResponseDataFundsCashPaymentMethodFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataFundsCashPaymentMethodFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataFundsCashPaymentMethod {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'label': json['label'],
		'last4': json['last4'] ?? undefined,
		'expires': json['expires'] ?? undefined,
	};
}
export function GetSponsoredAdBillingResponseDataFundsCashPaymentMethodToJSON(value?: GetSponsoredAdBillingResponseDataFundsCashPaymentMethod | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'label': value.label,
		'last4': value.last4,
		'expires': value.expires,
	};
}
