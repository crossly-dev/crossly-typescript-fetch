export interface CreatePayoutConnectOnboardRequest {
	country?: string;
}
export function CreatePayoutConnectOnboardRequestFromJSON(json: any): CreatePayoutConnectOnboardRequest {
	return CreatePayoutConnectOnboardRequestFromJSONTyped(json, false);
}
export function CreatePayoutConnectOnboardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutConnectOnboardRequest {
	if (json == null) return json;
	return {
		'country': json['country'] ?? undefined,
	};
}
export function CreatePayoutConnectOnboardRequestToJSON(value?: CreatePayoutConnectOnboardRequest | null): any {
	if (value == null) return value;
	return {
		'country': value.country,
	};
}
