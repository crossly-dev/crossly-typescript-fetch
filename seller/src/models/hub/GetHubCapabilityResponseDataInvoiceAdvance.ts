export interface GetHubCapabilityResponseDataInvoiceAdvance {
	live: boolean;
}
export function GetHubCapabilityResponseDataInvoiceAdvanceFromJSON(json: any): GetHubCapabilityResponseDataInvoiceAdvance {
	return GetHubCapabilityResponseDataInvoiceAdvanceFromJSONTyped(json, false);
}
export function GetHubCapabilityResponseDataInvoiceAdvanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataInvoiceAdvance {
	if (json == null) return json;
	return {
		'live': json['live'],
	};
}
export function GetHubCapabilityResponseDataInvoiceAdvanceToJSON(value?: GetHubCapabilityResponseDataInvoiceAdvance | null): any {
	if (value == null) return value;
	return {
		'live': value.live,
	};
}
