export interface CreateCbxClaimQuoteResponseData {
	requestedBaseUnits: string;
	serviceFeeBaseUnits: string;
	networkFeeBaseUnits: string;
	netBaseUnits: string;
	requestedCents: number;
	serviceFeeCents: number;
	networkFeeCents: number;
	netCents: number;
	appliedBound: string;
}
export function CreateCbxClaimQuoteResponseDataFromJSON(json: any): CreateCbxClaimQuoteResponseData {
	return CreateCbxClaimQuoteResponseDataFromJSONTyped(json, false);
}
export function CreateCbxClaimQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimQuoteResponseData {
	if (json == null) return json;
	return {
		'requestedBaseUnits': json['requestedBaseUnits'],
		'serviceFeeBaseUnits': json['serviceFeeBaseUnits'],
		'networkFeeBaseUnits': json['networkFeeBaseUnits'],
		'netBaseUnits': json['netBaseUnits'],
		'requestedCents': json['requestedCents'],
		'serviceFeeCents': json['serviceFeeCents'],
		'networkFeeCents': json['networkFeeCents'],
		'netCents': json['netCents'],
		'appliedBound': json['appliedBound'],
	};
}
export function CreateCbxClaimQuoteResponseDataToJSON(value?: CreateCbxClaimQuoteResponseData | null): any {
	if (value == null) return value;
	return {
		'requestedBaseUnits': value.requestedBaseUnits,
		'serviceFeeBaseUnits': value.serviceFeeBaseUnits,
		'networkFeeBaseUnits': value.networkFeeBaseUnits,
		'netBaseUnits': value.netBaseUnits,
		'requestedCents': value.requestedCents,
		'serviceFeeCents': value.serviceFeeCents,
		'networkFeeCents': value.networkFeeCents,
		'netCents': value.netCents,
		'appliedBound': value.appliedBound,
	};
}
