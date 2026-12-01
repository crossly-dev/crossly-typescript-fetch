import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingCsvImportCommitResponseDataColumns,
  CreateListingCsvImportCommitResponseDataColumnsFromJSON,
  CreateListingCsvImportCommitResponseDataColumnsFromJSONTyped,
  CreateListingCsvImportCommitResponseDataColumnsToJSON,
} from './CreateListingCsvImportCommitResponseDataColumns.ts';
import {
  CreateListingCsvImportCommitResponseDataRows,
  CreateListingCsvImportCommitResponseDataRowsFromJSON,
  CreateListingCsvImportCommitResponseDataRowsFromJSONTyped,
  CreateListingCsvImportCommitResponseDataRowsToJSON,
} from './CreateListingCsvImportCommitResponseDataRows.ts';
import {
  CreateListingCsvImportCommitResponseDataUpdateErrors,
  CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSON,
  CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSONTyped,
  CreateListingCsvImportCommitResponseDataUpdateErrorsToJSON,
} from './CreateListingCsvImportCommitResponseDataUpdateErrors.ts';

export interface CreateListingCsvImportCommitResponseData {
  createdListingIds: Array<string>;
  bulkJobIds: Array<string>;
  changeSetIds: Array<string>;
  /**
   * Listings a marketplace rule refused at save time (the rest still saved), with why.
   */
  updateErrors: Array<CreateListingCsvImportCommitResponseDataUpdateErrors>;
  columns: Array<CreateListingCsvImportCommitResponseDataColumns>;
  rows: Array<CreateListingCsvImportCommitResponseDataRows>;
  unchanged: number;
  totalRows: number;
  creates: number;
  updates: number;
  maxRows: number;
}

export function CreateListingCsvImportCommitResponseDataFromJSON(json: any): CreateListingCsvImportCommitResponseData {
  return CreateListingCsvImportCommitResponseDataFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'createdListingIds': json['createdListingIds'],
    'bulkJobIds': json['bulkJobIds'],
    'changeSetIds': json['changeSetIds'],
    'updateErrors': ((json['updateErrors'] as Array<any>).map(CreateListingCsvImportCommitResponseDataUpdateErrorsFromJSON)),
    'columns': ((json['columns'] as Array<any>).map(CreateListingCsvImportCommitResponseDataColumnsFromJSON)),
    'rows': ((json['rows'] as Array<any>).map(CreateListingCsvImportCommitResponseDataRowsFromJSON)),
    'unchanged': json['unchanged'],
    'totalRows': json['totalRows'],
    'creates': json['creates'],
    'updates': json['updates'],
    'maxRows': json['maxRows'],
  };
}

export function CreateListingCsvImportCommitResponseDataToJSON(value?: CreateListingCsvImportCommitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'createdListingIds': value.createdListingIds,
    'bulkJobIds': value.bulkJobIds,
    'changeSetIds': value.changeSetIds,
    'updateErrors': ((value.updateErrors as Array<any>).map(CreateListingCsvImportCommitResponseDataUpdateErrorsToJSON)),
    'columns': ((value.columns as Array<any>).map(CreateListingCsvImportCommitResponseDataColumnsToJSON)),
    'rows': ((value.rows as Array<any>).map(CreateListingCsvImportCommitResponseDataRowsToJSON)),
    'unchanged': value.unchanged,
    'totalRows': value.totalRows,
    'creates': value.creates,
    'updates': value.updates,
    'maxRows': value.maxRows,
  };
}

