import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCsvImportCommitResponseDataRows {
  line: number;
  action: CreateListingCsvImportCommitResponseDataRowsActionEnum;
  id?: string | null;
  title?: string | null;
}

export enum CreateListingCsvImportCommitResponseDataRowsActionEnum {
  Update = 'update',
  Unchanged = 'unchanged',
  Create = 'create'
}

export function CreateListingCsvImportCommitResponseDataRowsFromJSON(json: any): CreateListingCsvImportCommitResponseDataRows {
  return CreateListingCsvImportCommitResponseDataRowsFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'action': json['action'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'title': !exists(json, 'title') ? undefined : json['title'],
  };
}

export function CreateListingCsvImportCommitResponseDataRowsToJSON(value?: CreateListingCsvImportCommitResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'action': value.action,
    'id': value.id,
    'title': value.title,
  };
}

