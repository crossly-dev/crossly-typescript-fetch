export interface CreateWholesaleInvoiceMarkPaidRequest {
	method: CreateWholesaleInvoiceMarkPaidRequestMethodEnum;
	reference?: string;
	/** Omitted = the whole remaining balance. */
	amountCents?: number;
}
export enum CreateWholesaleInvoiceMarkPaidRequestMethodEnum {
	Check = 'check',
	Other = 'other',
	Card = 'card',
	Ach = 'ach',
	Wire = 'wire'
}
export function CreateWholesaleInvoiceMarkPaidRequestFromJSON(json: any): CreateWholesaleInvoiceMarkPaidRequest {
	return CreateWholesaleInvoiceMarkPaidRequestFromJSONTyped(json, false);
}
export function CreateWholesaleInvoiceMarkPaidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleInvoiceMarkPaidRequest {
	if (json == null) return json;
	return {
		'method': json['method'],
		'reference': json['reference'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
	};
}
export function CreateWholesaleInvoiceMarkPaidRequestToJSON(value?: CreateWholesaleInvoiceMarkPaidRequest | null): any {
	if (value == null) return value;
	return {
		'method': value.method,
		'reference': value.reference,
		'amountCents': value.amountCents,
	};
}
