import { exists } from '../../runtime.ts';
import { CreateActionLogExportRequestFilters, CreateActionLogExportRequestFiltersFromJSON, CreateActionLogExportRequestFiltersToJSON } from './CreateActionLogExportRequestFilters.ts';
export interface CreateActionLogExportRequest {
	format: CreateActionLogExportRequestFormatEnum;
	report?: CreateActionLogExportRequestReportEnum;
	filters?: CreateActionLogExportRequestFilters;
}
export enum CreateActionLogExportRequestFormatEnum {
	Csv = 'csv',
	Pdf = 'pdf',
	Ndjson = 'ndjson'
}/**
*/
export enum CreateActionLogExportRequestReportEnum {
	Events = 'events',
	Summary = 'summary'
}
export function CreateActionLogExportRequestFromJSON(json: any): CreateActionLogExportRequest {
	return CreateActionLogExportRequestFromJSONTyped(json, false);
}
export function CreateActionLogExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateActionLogExportRequest {
	if (json == null) return json;
	return {
		'format': json['format'],
		'report': json['report'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : CreateActionLogExportRequestFiltersFromJSON(json['filters']),
	};
}
export function CreateActionLogExportRequestToJSON(value?: CreateActionLogExportRequest | null): any {
	if (value == null) return value;
	return {
		'format': value.format,
		'report': value.report,
		'filters': CreateActionLogExportRequestFiltersToJSON(value.filters),
	};
}
