import { CreateListingCsvImportCommitResponseDataColumns, CreateListingCsvImportCommitResponseDataColumnsFromJSON, CreateListingCsvImportCommitResponseDataColumnsToJSON } from './CreateListingCsvImportCommitResponseDataColumns.ts';
import { CreateListingCsvImportCommitResponseDataRows, CreateListingCsvImportCommitResponseDataRowsFromJSON, CreateListingCsvImportCommitResponseDataRowsToJSON } from './CreateListingCsvImportCommitResponseDataRows.ts';
import { CreateListingCsvImportValidateResponseDataIssues, CreateListingCsvImportValidateResponseDataIssuesFromJSON, CreateListingCsvImportValidateResponseDataIssuesToJSON } from './CreateListingCsvImportValidateResponseDataIssues.ts';
export interface CreateListingCsvImportValidateResponseData {
	ok: boolean;
	totalRows: number;
	creates: number;
	updates: number;
	unchanged: number;
	issueCount: number;
	issues: Array<CreateListingCsvImportValidateResponseDataIssues>;
	columns: Array<CreateListingCsvImportCommitResponseDataColumns>;
	rows: Array<CreateListingCsvImportCommitResponseDataRows>;
	maxRows: number;
}
export function CreateListingCsvImportValidateResponseDataFromJSON(json: any): CreateListingCsvImportValidateResponseData {
	return CreateListingCsvImportValidateResponseDataFromJSONTyped(json, false);
}
export function CreateListingCsvImportValidateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportValidateResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'totalRows': json['totalRows'],
		'creates': json['creates'],
		'updates': json['updates'],
		'unchanged': json['unchanged'],
		'issueCount': json['issueCount'],
		'issues': ((json['issues'] as Array<any>).map(CreateListingCsvImportValidateResponseDataIssuesFromJSON)),
		'columns': ((json['columns'] as Array<any>).map(CreateListingCsvImportCommitResponseDataColumnsFromJSON)),
		'rows': ((json['rows'] as Array<any>).map(CreateListingCsvImportCommitResponseDataRowsFromJSON)),
		'maxRows': json['maxRows'],
	};
}
export function CreateListingCsvImportValidateResponseDataToJSON(value?: CreateListingCsvImportValidateResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'totalRows': value.totalRows,
		'creates': value.creates,
		'updates': value.updates,
		'unchanged': value.unchanged,
		'issueCount': value.issueCount,
		'issues': ((value.issues as Array<any>).map(CreateListingCsvImportValidateResponseDataIssuesToJSON)),
		'columns': ((value.columns as Array<any>).map(CreateListingCsvImportCommitResponseDataColumnsToJSON)),
		'rows': ((value.rows as Array<any>).map(CreateListingCsvImportCommitResponseDataRowsToJSON)),
		'maxRows': value.maxRows,
	};
}
