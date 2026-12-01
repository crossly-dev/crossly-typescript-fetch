export interface CreateWholesaleInvoiceCreditNoteRequest {
	amountCents: number;
	reason: CreateWholesaleInvoiceCreditNoteRequestReasonEnum;
	note?: string;
}
export enum CreateWholesaleInvoiceCreditNoteRequestReasonEnum {
	Other = 'other',
	Returned = 'returned',
	Damaged = 'damaged',
	Goodwill = 'goodwill',
	ShortShipment = 'short_shipment',
	PricingError = 'pricing_error'
}
export function CreateWholesaleInvoiceCreditNoteRequestFromJSON(json: any): CreateWholesaleInvoiceCreditNoteRequest {
	return CreateWholesaleInvoiceCreditNoteRequestFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceCreditNoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceCreditNoteRequest {
	if (json == null) return json;
	return {
		'amountCents': json['amountCents'],
		'reason': json['reason'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWholesaleInvoiceCreditNoteRequestToJSON(value?: CreateWholesaleInvoiceCreditNoteRequest | null): any {
	if (value == null) return value;
	return {
		'amountCents': value.amountCents,
		'reason': value.reason,
		'note': value.note,
	};
}
