export interface CreateFundingDrawRequest {
	amountCents: number;
	supplierName: string;
	acceptedAprBps: number;
	idempotencyKey: string;
	invoiceRef?: string;
	invoiceUrl?: string;
	/** An uploaded invoice: POST …/funding/invoice-files, PUT the bytes, then draw with its id. */
	invoiceFileId?: string;
}
export function CreateFundingDrawRequestFromJSON(json: any): CreateFundingDrawRequest {
	return CreateFundingDrawRequestFromJSONTyped(json, false);
}
export function CreateFundingDrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'supplierName': json['supplierName'],
		'acceptedAprBps': json['acceptedAprBps'],
		'idempotencyKey': json['idempotencyKey'],
		'invoiceRef': json['invoiceRef'] ?? undefined,
		'invoiceUrl': json['invoiceUrl'] ?? undefined,
		'invoiceFileId': json['invoiceFileId'] ?? undefined,
	};
}
export function CreateFundingDrawRequestToJSON(value?: CreateFundingDrawRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'supplierName': value.supplierName,
		'acceptedAprBps': value.acceptedAprBps,
		'idempotencyKey': value.idempotencyKey,
		'invoiceRef': value.invoiceRef,
		'invoiceUrl': value.invoiceUrl,
		'invoiceFileId': value.invoiceFileId,
	};
}
