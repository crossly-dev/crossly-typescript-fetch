export interface WholesaleInvoiceResponseDataWriteOffs {
	id: string;
	amountCents: number;
	note?: string | null;
	createdAt: Date;
}
export function WholesaleInvoiceResponseDataWriteOffsFromJSON(json: any): WholesaleInvoiceResponseDataWriteOffs {
	return WholesaleInvoiceResponseDataWriteOffsFromJSONTyped(json, false);
}
export function WholesaleInvoiceResponseDataWriteOffsFromJSONTyped(json: any, ignoreDiscriminator: boolean): WholesaleInvoiceResponseDataWriteOffs {
	if (json == null) return json;
	return {
		'id': json['id'],
		'amountCents': json['amountCents'],
		'note': json['note'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function WholesaleInvoiceResponseDataWriteOffsToJSON(value?: WholesaleInvoiceResponseDataWriteOffs | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'amountCents': value.amountCents,
		'note': value.note,
		'createdAt': (value.createdAt.toISOString()),
	};
}
