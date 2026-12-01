export interface ListBillingInvoicesItem {
	id: string;
	number?: string | null;
	status: string;
	amountCents: number;
	currency: string;
	/** ISO 8601. */
	created: string;
	hostedUrl?: string | null;
	pdfUrl?: string | null;
}
export function ListBillingInvoicesItemFromJSON(json: any): ListBillingInvoicesItem {
	return ListBillingInvoicesItemFromJSONTyped(json, false);
}
export function ListBillingInvoicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingInvoicesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'number': json['number'] ?? undefined,
		'status': json['status'],
		'amountCents': json['amountCents'],
		'currency': json['currency'],
		'created': json['created'],
		'hostedUrl': json['hostedUrl'] ?? undefined,
		'pdfUrl': json['pdfUrl'] ?? undefined,
	};
}
export function ListBillingInvoicesItemToJSON(value?: ListBillingInvoicesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'number': value.number,
		'status': value.status,
		'amountCents': value.amountCents,
		'currency': value.currency,
		'created': value.created,
		'hostedUrl': value.hostedUrl,
		'pdfUrl': value.pdfUrl,
	};
}
