import { exists } from '../../runtime.ts';
import { CreateBookExpenseResponseDataPossibleDuplicateOf, CreateBookExpenseResponseDataPossibleDuplicateOfFromJSON, CreateBookExpenseResponseDataPossibleDuplicateOfToJSON } from './CreateBookExpenseResponseDataPossibleDuplicateOf.ts';
export interface GetBookExpenseResponseDataRows {
	occurrences: number;
	amountInRangeCents: number;
	id: string;
	date: string;
	amountCents: number;
	category: string;
	categoryLabel: string;
	scheduleCLine: string;
	vendor?: string | null;
	description?: string | null;
	receiptUrl?: string | null;
	recurring?: GetBookExpenseResponseDataRowsRecurringEnum;
	recurringUntil?: string | null;
	source: string;
	/** The charge it came from (a billing charge, an interest movement, a grading order); null for manual rows. */
	sourceRef?: string | null;
	/** Where it came from in words ("Crossly ads", "Entered by you"). */
	sourceLabel: string;
	/** Posted by Crossly for its own charge (audit4 D4): read-only, shown with a Crossly badge. */
	crossly: boolean;
	possibleDuplicateOf?: CreateBookExpenseResponseDataPossibleDuplicateOf | null;
	createdAt?: string | null;
	updatedAt?: string | null;
}
export enum GetBookExpenseResponseDataRowsRecurringEnum {
	Monthly = 'monthly',
	Yearly = 'yearly'
}
export function GetBookExpenseResponseDataRowsFromJSON(json: any): GetBookExpenseResponseDataRows {
	return GetBookExpenseResponseDataRowsFromJSONTyped(json, false);
}
export function GetBookExpenseResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookExpenseResponseDataRows {
	if (json == null) return json;
	return {
		'occurrences': json['occurrences'],
		'amountInRangeCents': json['amountInRangeCents'],
		'id': json['id'],
		'date': json['date'],
		'amountCents': json['amountCents'],
		'category': json['category'],
		'categoryLabel': json['categoryLabel'],
		'scheduleCLine': json['scheduleCLine'],
		'vendor': json['vendor'] ?? undefined,
		'description': json['description'] ?? undefined,
		'receiptUrl': json['receiptUrl'] ?? undefined,
		'recurring': json['recurring'] ?? undefined,
		'recurringUntil': json['recurringUntil'] ?? undefined,
		'source': json['source'],
		'sourceRef': json['sourceRef'] ?? undefined,
		'sourceLabel': json['sourceLabel'],
		'crossly': json['crossly'],
		'possibleDuplicateOf': !exists(json, 'possibleDuplicateOf') ? undefined : CreateBookExpenseResponseDataPossibleDuplicateOfFromJSON(json['possibleDuplicateOf']),
		'createdAt': json['createdAt'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetBookExpenseResponseDataRowsToJSON(value?: GetBookExpenseResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'occurrences': value.occurrences,
		'amountInRangeCents': value.amountInRangeCents,
		'id': value.id,
		'date': value.date,
		'amountCents': value.amountCents,
		'category': value.category,
		'categoryLabel': value.categoryLabel,
		'scheduleCLine': value.scheduleCLine,
		'vendor': value.vendor,
		'description': value.description,
		'receiptUrl': value.receiptUrl,
		'recurring': value.recurring,
		'recurringUntil': value.recurringUntil,
		'source': value.source,
		'sourceRef': value.sourceRef,
		'sourceLabel': value.sourceLabel,
		'crossly': value.crossly,
		'possibleDuplicateOf': CreateBookExpenseResponseDataPossibleDuplicateOfToJSON(value.possibleDuplicateOf),
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
