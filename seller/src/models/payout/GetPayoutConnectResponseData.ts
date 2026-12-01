export interface GetPayoutConnectResponseData {
	status: string;
	defaultCountry?: string;
	accountSource: string;
	payoutsEnabled?: boolean;
	chargesEnabled?: boolean;
	/** `capabilities.transfers === 'active'` — the capability every Crossly payout uses. */
	transfersActive?: boolean;
	detailsSubmitted?: boolean;
	taxReporting1099kReady?: boolean;
	/** ISO 3166-1 alpha-2, upper case. */
	country?: string | null;
	agreement?: GetPayoutConnectResponseDataAgreementEnum;
	/** Settlement currency, upper case (USD, GBP, EUR…). */
	defaultCurrency?: string | null;
	accountId?: string;
	payoutsSupported?: boolean;
	message?: string | null;
}
export enum GetPayoutConnectResponseDataAgreementEnum {
	Full = 'full',
	Recipient = 'recipient'
}
export function GetPayoutConnectResponseDataFromJSON(json: any): GetPayoutConnectResponseData {
	return GetPayoutConnectResponseDataFromJSONTyped(json, false);
}
export function GetPayoutConnectResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutConnectResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'defaultCountry': json['defaultCountry'] ?? undefined,
		'accountSource': json['accountSource'],
		'payoutsEnabled': json['payoutsEnabled'] ?? undefined,
		'chargesEnabled': json['chargesEnabled'] ?? undefined,
		'transfersActive': json['transfersActive'] ?? undefined,
		'detailsSubmitted': json['detailsSubmitted'] ?? undefined,
		'taxReporting1099kReady': json['taxReporting1099kReady'] ?? undefined,
		'country': json['country'] ?? undefined,
		'agreement': json['agreement'] ?? undefined,
		'defaultCurrency': json['defaultCurrency'] ?? undefined,
		'accountId': json['accountId'] ?? undefined,
		'payoutsSupported': json['payoutsSupported'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function GetPayoutConnectResponseDataToJSON(value?: GetPayoutConnectResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'defaultCountry': value.defaultCountry,
		'accountSource': value.accountSource,
		'payoutsEnabled': value.payoutsEnabled,
		'chargesEnabled': value.chargesEnabled,
		'transfersActive': value.transfersActive,
		'detailsSubmitted': value.detailsSubmitted,
		'taxReporting1099kReady': value.taxReporting1099kReady,
		'country': value.country,
		'agreement': value.agreement,
		'defaultCurrency': value.defaultCurrency,
		'accountId': value.accountId,
		'payoutsSupported': value.payoutsSupported,
		'message': value.message,
	};
}
