export interface WholesaleInvoiceResponseDataCreditNotes {
	id: string;
	number?: string | null;
	amountCents: number;
	reason?: string | null;
	note?: string | null;
	createdAt: Date;
}
export function WholesaleInvoiceResponseDataCreditNotesFromJSON(json: any): WholesaleInvoiceResponseDataCreditNotes {
	return WholesaleInvoiceResponseDataCreditNotesFromJSONTyped(json, false);
}
export function WholesaleInvoiceResponseDataCreditNotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataCreditNotes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'number': json['number'] ?? undefined,
		'amountCents': json['amountCents'],
		'reason': json['reason'] ?? undefined,
		'note': json['note'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function WholesaleInvoiceResponseDataCreditNotesToJSON(value?: WholesaleInvoiceResponseDataCreditNotes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'number': value.number,
		'amountCents': value.amountCents,
		'reason': value.reason,
		'note': value.note,
		'createdAt': (value.createdAt.toISOString()),
	};
}
