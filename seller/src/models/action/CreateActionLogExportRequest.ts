import { exists, mapValues } from '../../runtime.ts';
import {
  CreateActionLogExportRequestFilters,
  CreateActionLogExportRequestFiltersFromJSON,
  CreateActionLogExportRequestFiltersFromJSONTyped,
  CreateActionLogExportRequestFiltersToJSON,
} from './CreateActionLogExportRequestFilters.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'report': !exists(json, 'report') ? undefined : json['report'],
    'filters': !exists(json, 'filters') ? undefined : CreateActionLogExportRequestFiltersFromJSON(json['filters']),
  };
}

export function CreateActionLogExportRequestToJSON(value?: CreateActionLogExportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'report': value.report,
    'filters': CreateActionLogExportRequestFiltersToJSON(value.filters),
  };
}

