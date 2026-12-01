export interface CreateBookExpenseRequest {
	date: string;
	amountCents: number;
	category: string;
	vendor?: string | null;
	description?: string | null;
	receiptUrl?: string | null;
	recurring?: CreateBookExpenseRequestRecurringEnum;
	recurringUntil?: string | null;
}
export enum CreateBookExpenseRequestRecurringEnum {
	Monthly = 'monthly',
	Yearly = 'yearly'
}
export function CreateBookExpenseRequestFromJSON(json: any): CreateBookExpenseRequest {
	return CreateBookExpenseRequestFromJSONTyped(json, false);
}
export function CreateBookExpenseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseRequest {
	if (json == null) return json;
	return {
		'date': json['date'],
		'amountCents': json['amountCents'],
		'category': json['category'],
		'vendor': json['vendor'] ?? undefined,
		'description': json['description'] ?? undefined,
		'receiptUrl': json['receiptUrl'] ?? undefined,
		'recurring': json['recurring'] ?? undefined,
		'recurringUntil': json['recurringUntil'] ?? undefined,
	};
}
export function CreateBookExpenseRequestToJSON(value?: CreateBookExpenseRequest | null): any {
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
