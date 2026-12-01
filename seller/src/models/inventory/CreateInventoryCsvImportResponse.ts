import { exists } from '../../runtime.ts';
import { CreateImportCompetitorResponseCapacity, CreateImportCompetitorResponseCapacityFromJSON, CreateImportCompetitorResponseCapacityToJSON } from '../imports/CreateImportCompetitorResponseCapacity.ts';
import { CreateInventoryCsvImportResponseProblems, CreateInventoryCsvImportResponseProblemsFromJSON, CreateInventoryCsvImportResponseProblemsToJSON } from './CreateInventoryCsvImportResponseProblems.ts';
import { CreateInventoryCsvImportResponseRows, CreateInventoryCsvImportResponseRowsFromJSON, CreateInventoryCsvImportResponseRowsToJSON } from './CreateInventoryCsvImportResponseRows.ts';
export interface CreateInventoryCsvImportResponse {
	problems: Array<CreateInventoryCsvImportResponseProblems>;
	problemCount: number;
	maxRows: number;
	/** New items written — or, on a dry run, that WOULD be written. */
	created: number;
	/** Existing items updated by SKU — or, on a dry run, that would be. */
	updated: number;
	/**
	 * Rows that can be imported: `created + updated + skippedOverLimit`.
	 * Zero means the file has nothing usable in it.
	 */
	usable: number;
	totalRows: number;
	listingsCreated: number;
	/** New rows left out because the monthly item limit was reached. */
	skippedOverLimit: number;
	capacity: CreateImportCompetitorResponseCapacity;
	/** True when nothing was written — a preview pass. */
	dryRun: boolean;
	/** Per-row outcome, in file order — only when the caller asked (`withRows`). */
	rows?: Array<CreateInventoryCsvImportResponseRows> | null;
}
export function CreateInventoryCsvImportResponseFromJSON(json: any): CreateInventoryCsvImportResponse {
	return CreateInventoryCsvImportResponseFromJSONTyped(json, false);
}
export function CreateInventoryCsvImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportResponse {
	if (json == null) return json;
	return {
		'problems': ((json['problems'] as Array<any>).map(CreateInventoryCsvImportResponseProblemsFromJSON)),
		'problemCount': json['problemCount'],
		'maxRows': json['maxRows'],
		'created': json['created'],
		'updated': json['updated'],
		'usable': json['usable'],
		'totalRows': json['totalRows'],
		'listingsCreated': json['listingsCreated'],
		'skippedOverLimit': json['skippedOverLimit'],
		'capacity': CreateImportCompetitorResponseCapacityFromJSON(json['capacity']),
		'dryRun': json['dryRun'],
		'rows': !exists(json, 'rows') ? undefined : (json['rows'] === null ? null : (json['rows'] as Array<any>).map(CreateInventoryCsvImportResponseRowsFromJSON)),
	};
}
export function CreateInventoryCsvImportResponseToJSON(value?: CreateInventoryCsvImportResponse | null): any {
	if (value == null) return value;
	return {
		'problems': ((value.problems as Array<any>).map(CreateInventoryCsvImportResponseProblemsToJSON)),
		'problemCount': value.problemCount,
		'maxRows': value.maxRows,
		'created': value.created,
		'updated': value.updated,
		'usable': value.usable,
		'totalRows': value.totalRows,
		'listingsCreated': value.listingsCreated,
		'skippedOverLimit': value.skippedOverLimit,
		'capacity': CreateImportCompetitorResponseCapacityToJSON(value.capacity),
		'dryRun': value.dryRun,
		'rows': value.rows === undefined ? undefined : (value.rows === null ? null : (value.rows as Array<any>).map(CreateInventoryCsvImportResponseRowsToJSON)),
	};
}
