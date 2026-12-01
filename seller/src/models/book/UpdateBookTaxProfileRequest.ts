export interface UpdateBookTaxProfileRequest {
	timezone?: string;
	filingStatus?: UpdateBookTaxProfileRequestFilingStatusEnum;
	state?: string | null;
	setAsideRateBps?: number;
	federalRateBps?: number | null;
	stateRateBps?: number | null;
	accountingMethod?: UpdateBookTaxProfileRequestAccountingMethodEnum;
	businessName?: string | null;
	ein?: string | null;
	address?: string | null;
}
export enum UpdateBookTaxProfileRequestFilingStatusEnum {
	Single = 'single',
	MarriedJoint = 'married_joint',
	MarriedSeparate = 'married_separate',
	HeadOfHousehold = 'head_of_household'
}/**
*/
export enum UpdateBookTaxProfileRequestAccountingMethodEnum {
	Cash = 'cash',
	Accrual = 'accrual'
}
export function UpdateBookTaxProfileRequestFromJSON(json: any): UpdateBookTaxProfileRequest {
	return UpdateBookTaxProfileRequestFromJSONTyped(json, false);
}
export function UpdateBookTaxProfileRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBookTaxProfileRequest {
	if (json == null) return json;
	return {
		'timezone': json['timezone'] ?? undefined,
		'filingStatus': json['filingStatus'] ?? undefined,
		'state': json['state'] ?? undefined,
		'setAsideRateBps': json['setAsideRateBps'] ?? undefined,
		'federalRateBps': json['federalRateBps'] ?? undefined,
		'stateRateBps': json['stateRateBps'] ?? undefined,
		'accountingMethod': json['accountingMethod'] ?? undefined,
		'businessName': json['businessName'] ?? undefined,
		'ein': json['ein'] ?? undefined,
		'address': json['address'] ?? undefined,
	};
}
export function UpdateBookTaxProfileRequestToJSON(value?: UpdateBookTaxProfileRequest | null): any {
	if (value == null) return value;
	return {
		'timezone': value.timezone,
		'filingStatus': value.filingStatus,
		'state': value.state,
		'setAsideRateBps': value.setAsideRateBps,
		'federalRateBps': value.federalRateBps,
		'stateRateBps': value.stateRateBps,
		'accountingMethod': value.accountingMethod,
		'businessName': value.businessName,
		'ein': value.ein,
		'address': value.address,
	};
}
