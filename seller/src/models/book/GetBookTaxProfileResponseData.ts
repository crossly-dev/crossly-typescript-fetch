import { exists } from '../../runtime.ts';
export interface GetBookTaxProfileResponseData {
	_exists: boolean;
	timezone: string;
	filingStatus?: string | null;
	state?: string | null;
	setAsideRateBps: number;
	federalRateBps?: number | null;
	stateRateBps?: number | null;
	accountingMethod: string;
	businessName?: string | null;
	ein?: string | null;
	address?: string | null;
	updatedAt?: string | null;
}
export function GetBookTaxProfileResponseDataFromJSON(json: any): GetBookTaxProfileResponseData {
	return GetBookTaxProfileResponseDataFromJSONTyped(json, false);
}
export function GetBookTaxProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTaxProfileResponseData {
	if (json == null) return json;
	return {
		'_exists': json['exists'],
		'timezone': json['timezone'],
		'filingStatus': json['filingStatus'] ?? undefined,
		'state': json['state'] ?? undefined,
		'setAsideRateBps': json['setAsideRateBps'],
		'federalRateBps': json['federalRateBps'] ?? undefined,
		'stateRateBps': json['stateRateBps'] ?? undefined,
		'accountingMethod': json['accountingMethod'],
		'businessName': json['businessName'] ?? undefined,
		'ein': json['ein'] ?? undefined,
		'address': json['address'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetBookTaxProfileResponseDataToJSON(value?: GetBookTaxProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'exists': value._exists,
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
		'updatedAt': value.updatedAt,
	};
}
