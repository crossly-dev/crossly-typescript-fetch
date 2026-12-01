export interface UpdateBookExpenseRequest {
	date?: string;
	amountCents?: number;
	category?: string;
	vendor?: string | null;
	description?: string | null;
	receiptUrl?: string | null;
	recurring?: UpdateBookExpenseRequestRecurringEnum;
	recurringUntil?: string | null;
}
export enum UpdateBookExpenseRequestRecurringEnum {
	Monthly = 'monthly',
	Yearly = 'yearly'
}
export function UpdateBookExpenseRequestFromJSON(json: any): UpdateBookExpenseRequest {
	return UpdateBookExpenseRequestFromJSONTyped(json, false);
}
export function UpdateBookExpenseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBookExpenseRequest {
	if (json == null) return json;
	return {
		'date': json['date'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'category': json['category'] ?? undefined,
		'vendor': json['vendor'] ?? undefined,
		'description': json['description'] ?? undefined,
		'receiptUrl': json['receiptUrl'] ?? undefined,
		'recurring': json['recurring'] ?? undefined,
		'recurringUntil': json['recurringUntil'] ?? undefined,
	};
}
export function UpdateBookExpenseRequestToJSON(value?: UpdateBookExpenseRequest | null): any {
	if (value == null) return value;
	return {
		'date': value.date,
		'amountCents': value.amountCents,
		'category': value.category,
		'vendor': value.vendor,
		'description': value.description,
		'receiptUrl': value.receiptUrl,
		'recurring': value.recurring,
		'recurringUntil': value.recurringUntil,
	};
}
