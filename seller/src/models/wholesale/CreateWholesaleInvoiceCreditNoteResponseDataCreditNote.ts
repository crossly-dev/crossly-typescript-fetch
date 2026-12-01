export interface CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
	number?: string | null;
	id: string;
	createdAt: Date;
	kind: string;
	invoiceId: string;
	note?: string | null;
	createdByUserId?: string | null;
	sellerUserId: string;
	amountCents: number;
	buyerUserId: string;
	reason?: string | null;
}
export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSON(json: any): CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
	return CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteResponseDataCreditNote {
	if (json == null) return json;
	return {
		'number': json['number'] ?? undefined,
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'kind': json['kind'],
		'invoiceId': json['invoiceId'],
		'note': json['note'] ?? undefined,
		'createdByUserId': json['createdByUserId'] ?? undefined,
		'sellerUserId': json['sellerUserId'],
		'amountCents': json['amountCents'],
		'buyerUserId': json['buyerUserId'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateWholesaleInvoiceCreditNoteResponseDataCreditNoteToJSON(value?: CreateWholesaleInvoiceCreditNoteResponseDataCreditNote | null): any {
	if (value == null) return value;
	return {
		'number': value.number,
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'kind': value.kind,
		'invoiceId': value.invoiceId,
		'note': value.note,
		'createdByUserId': value.createdByUserId,
		'sellerUserId': value.sellerUserId,
		'amountCents': value.amountCents,
		'buyerUserId': value.buyerUserId,
		'reason': value.reason,
	};
}
