export interface CreateCbxWalletPaymentConfirmResponseData {
	paymentId: string;
	duplicate: boolean;
	releaseDecision: CreateCbxWalletPaymentConfirmResponseDataReleaseDecisionEnum;
	releaseReason: string;
	baseUnits: string;
	valueCents: number;
	centsPerToken: number;
	payerAddress: string;
	riskLevel?: string | null;
	riskExposures: Array<string>;
	screeningProvider?: string | null;
}
export enum CreateCbxWalletPaymentConfirmResponseDataReleaseDecisionEnum {
	Release = 'release',
	Review = 'review',
	Refuse = 'refuse'
}
export function CreateCbxWalletPaymentConfirmResponseDataFromJSON(json: any): CreateCbxWalletPaymentConfirmResponseData {
	return CreateCbxWalletPaymentConfirmResponseDataFromJSONTyped(json, false);
}
export function CreateCbxWalletPaymentConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentConfirmResponseData {
	if (json == null) return json;
	return {
		'paymentId': json['paymentId'],
		'duplicate': json['duplicate'],
		'releaseDecision': json['releaseDecision'],
		'releaseReason': json['releaseReason'],
		'baseUnits': json['baseUnits'],
		'valueCents': json['valueCents'],
		'centsPerToken': json['centsPerToken'],
		'payerAddress': json['payerAddress'],
		'riskLevel': json['riskLevel'] ?? undefined,
		'riskExposures': json['riskExposures'],
		'screeningProvider': json['screeningProvider'] ?? undefined,
	};
}
export function CreateCbxWalletPaymentConfirmResponseDataToJSON(value?: CreateCbxWalletPaymentConfirmResponseData | null): any {
	if (value == null) return value;
	return {
		'paymentId': value.paymentId,
		'duplicate': value.duplicate,
		'releaseDecision': value.releaseDecision,
		'releaseReason': value.releaseReason,
		'baseUnits': value.baseUnits,
		'valueCents': value.valueCents,
		'centsPerToken': value.centsPerToken,
		'payerAddress': value.payerAddress,
		'riskLevel': value.riskLevel,
		'riskExposures': value.riskExposures,
		'screeningProvider': value.screeningProvider,
	};
}
