export interface GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation {
	afterDays: number;
	action: GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationActionEnum;
}
export enum GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationActionEnum {
	Fee = 'fee',
	Remind = 'remind',
	ClaimDeposit = 'claim_deposit',
	ReportNotReturned = 'report_not_returned'
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation {
	return GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation {
	if (json == null) return json;
	return {
		'afterDays': json['afterDays'],
		'action': json['action'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation | null): any {
	if (value == null) return value;
	return {
		'afterDays': value.afterDays,
		'action': value.action,
	};
}
