export interface CreateBookExpenseImportResponseDataRows {
	/** The CSV line the row starts on (the header is line 1). */
	line: number;
	date?: string | null;
	amountCents?: number | null;
	category?: string | null;
	vendor?: string | null;
	note?: string | null;
	errors: Array<string>;
	/** existing = the books already have this date + amount + vendor; file = an earlier row of this CSV does. */
	duplicate?: CreateBookExpenseImportResponseDataRowsDuplicateEnum;
}
export enum CreateBookExpenseImportResponseDataRowsDuplicateEnum {
	File = 'file',
	Existing = 'existing'
}
export function CreateBookExpenseImportResponseDataRowsFromJSON(json: any): CreateBookExpenseImportResponseDataRows {
	return CreateBookExpenseImportResponseDataRowsFromJSONTyped(json, false);
}
export function CreateBookExpenseImportResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponseDataRows {
	if (json == null) return json;
	return {
		'line': json['line'],
		'date': json['date'] ?? undefined,
		'amountCents': json['amountCents'] ?? undefined,
		'category': json['category'] ?? undefined,
		'vendor': json['vendor'] ?? undefined,
		'note': json['note'] ?? undefined,
		'errors': json['errors'],
		'duplicate': json['duplicate'] ?? undefined,
	};
}
export function CreateBookExpenseImportResponseDataRowsToJSON(value?: CreateBookExpenseImportResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'date': value.date,
		'amountCents': value.amountCents,
		'category': value.category,
		'vendor': value.vendor,
		'note': value.note,
		'errors': value.errors,
		'duplicate': value.duplicate,
	};
}
