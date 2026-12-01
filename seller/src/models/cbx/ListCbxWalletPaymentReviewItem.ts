export interface ListCbxWalletPaymentReviewItem {
	id: string;
	externalId: string;
	payerAddress: string;
	baseUnits: string;
	valueCents: number;
	riskLevel?: string | null;
	riskExposures: Array<string>;
	screeningProvider?: string | null;
	releaseReason?: string | null;
	txSig: string;
	confirmedAt: string;
}
export function ListCbxWalletPaymentReviewItemFromJSON(json: any): ListCbxWalletPaymentReviewItem {
	return ListCbxWalletPaymentReviewItemFromJSONTyped(json, false);
}
export function ListCbxWalletPaymentReviewItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxWalletPaymentReviewItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'externalId': json['externalId'],
		'payerAddress': json['payerAddress'],
		'baseUnits': json['baseUnits'],
		'valueCents': json['valueCents'],
		'riskLevel': json['riskLevel'] ?? undefined,
		'riskExposures': json['riskExposures'],
		'screeningProvider': json['screeningProvider'] ?? undefined,
		'releaseReason': json['releaseReason'] ?? undefined,
		'txSig': json['txSig'],
		'confirmedAt': json['confirmedAt'],
	};
}
export function ListCbxWalletPaymentReviewItemToJSON(value?: ListCbxWalletPaymentReviewItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'externalId': value.externalId,
		'payerAddress': value.payerAddress,
		'baseUnits': value.baseUnits,
		'valueCents': value.valueCents,
		'riskLevel': value.riskLevel,
		'riskExposures': value.riskExposures,
		'screeningProvider': value.screeningProvider,
		'releaseReason': value.releaseReason,
		'txSig': value.txSig,
		'confirmedAt': value.confirmedAt,
	};
}
