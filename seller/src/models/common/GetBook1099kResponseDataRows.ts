export interface GetBook1099kResponseDataRows {
	platform: string;
	year: number;
	booksGrossCents: number;
	booksRefundsCents: number;
	transactions: number;
	expected: boolean;
	expectedBasis?: GetBook1099kResponseDataRowsExpectedBasisEnum;
	reportedGrossCents?: number | null;
	transactionsReported?: number | null;
	differenceCents?: number | null;
	notes?: string | null;
}
export enum GetBook1099kResponseDataRowsExpectedBasisEnum {
	State = 'state',
	Federal = 'federal'
}
export function GetBook1099kResponseDataRowsFromJSON(json: any): GetBook1099kResponseDataRows {
	return GetBook1099kResponseDataRowsFromJSONTyped(json, false);
}
export function GetBook1099kResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBook1099kResponseDataRows {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'year': json['year'],
		'booksGrossCents': json['booksGrossCents'],
		'booksRefundsCents': json['booksRefundsCents'],
		'transactions': json['transactions'],
		'expected': json['expected'],
		'expectedBasis': json['expectedBasis'] ?? undefined,
		'reportedGrossCents': json['reportedGrossCents'] ?? undefined,
		'transactionsReported': json['transactionsReported'] ?? undefined,
		'differenceCents': json['differenceCents'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function GetBook1099kResponseDataRowsToJSON(value?: GetBook1099kResponseDataRows | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'year': value.year,
		'booksGrossCents': value.booksGrossCents,
		'booksRefundsCents': value.booksRefundsCents,
		'transactions': value.transactions,
		'expected': value.expected,
		'expectedBasis': value.expectedBasis,
		'reportedGrossCents': value.reportedGrossCents,
		'transactionsReported': value.transactionsReported,
		'differenceCents': value.differenceCents,
		'notes': value.notes,
	};
}
