export interface GetWorldEarningPayoutAccountResponseData {
	status: string;
	accountId?: string;
	country?: string | null;
	payoutsSupported?: boolean;
	message?: string | null;
}
export function GetWorldEarningPayoutAccountResponseDataFromJSON(json: any): GetWorldEarningPayoutAccountResponseData {
	return GetWorldEarningPayoutAccountResponseDataFromJSONTyped(json, false);
}
export function GetWorldEarningPayoutAccountResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningPayoutAccountResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
		'accountId': json['accountId'] ?? undefined,
		'country': json['country'] ?? undefined,
		'payoutsSupported': json['payoutsSupported'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function GetWorldEarningPayoutAccountResponseDataToJSON(value?: GetWorldEarningPayoutAccountResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'accountId': value.accountId,
		'country': value.country,
		'payoutsSupported': value.payoutsSupported,
		'message': value.message,
	};
}
