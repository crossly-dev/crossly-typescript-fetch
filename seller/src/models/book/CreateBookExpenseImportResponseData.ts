import { CreateBookExpenseImportResponseDataRows, CreateBookExpenseImportResponseDataRowsFromJSON, CreateBookExpenseImportResponseDataRowsToJSON } from './CreateBookExpenseImportResponseDataRows.ts';
import { CreateBookExpenseImportResponseDataSummary, CreateBookExpenseImportResponseDataSummaryFromJSON, CreateBookExpenseImportResponseDataSummaryToJSON } from './CreateBookExpenseImportResponseDataSummary.ts';
export interface CreateBookExpenseImportResponseData {
	rows: Array<CreateBookExpenseImportResponseDataRows>;
	summary: CreateBookExpenseImportResponseDataSummary;
	committed: boolean;
	/** Rows written on a commit (0 on a preview). */
	imported: number;
}
export function CreateBookExpenseImportResponseDataFromJSON(json: any): CreateBookExpenseImportResponseData {
	return CreateBookExpenseImportResponseDataFromJSONTyped(json, false);
}
export function CreateBookExpenseImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBookExpenseImportResponseData {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(CreateBookExpenseImportResponseDataRowsFromJSON)),
		'summary': CreateBookExpenseImportResponseDataSummaryFromJSON(json['summary']),
		'committed': json['committed'],
		'imported': json['imported'],
	};
}
export function CreateBookExpenseImportResponseDataToJSON(value?: CreateBookExpenseImportResponseData | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(CreateBookExpenseImportResponseDataRowsToJSON)),
		'summary': CreateBookExpenseImportResponseDataSummaryToJSON(value.summary),
		'committed': value.committed,
		'imported': value.imported,
	};
}
