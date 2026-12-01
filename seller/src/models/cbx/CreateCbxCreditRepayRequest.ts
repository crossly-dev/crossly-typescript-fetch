export interface CreateCbxCreditRepayRequest {
	sellerUserId: string;
	cents: number;
	kind: CreateCbxCreditRepayRequestKindEnum;
	externalId: string;
	purchaseId?: string;
}
export enum CreateCbxCreditRepayRequestKindEnum {
	Payout = 'repay_payout',
	Invoice = 'repay_invoice'
}
export function CreateCbxCreditRepayRequestFromJSON(json: any): CreateCbxCreditRepayRequest {
	return CreateCbxCreditRepayRequestFromJSONTyped(json, false);
}
export function CreateCbxCreditRepayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRepayRequest {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
		'cents': json['cents'],
		'kind': json['kind'],
		'externalId': json['externalId'],
		'purchaseId': json['purchaseId'] ?? undefined,
	};
}
export function CreateCbxCreditRepayRequestToJSON(value?: CreateCbxCreditRepayRequest | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
		'cents': value.cents,
		'kind': value.kind,
		'externalId': value.externalId,
		'purchaseId': value.purchaseId,
	};
}
