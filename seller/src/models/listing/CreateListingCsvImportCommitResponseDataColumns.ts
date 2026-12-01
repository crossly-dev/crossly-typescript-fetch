import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCsvImportCommitResponseDataColumns {
  header: string;
  /**
   * The column it is read as (null = not read).
   */
  key?: string | null;
  _import?: CreateListingCsvImportCommitResponseDataColumnsImportEnum;
}

export enum CreateListingCsvImportCommitResponseDataColumnsImportEnum {
  Key = 'key',
  ReadOnly = 'read_only',
  Write = 'write',
  Create = 'create'
}

export function CreateListingCsvImportCommitResponseDataColumnsFromJSON(json: any): CreateListingCsvImportCommitResponseDataColumns {
  return CreateListingCsvImportCommitResponseDataColumnsFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitResponseDataColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitResponseDataColumns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'header': json['header'],
    'key': !exists(json, 'key') ? undefined : json['key'],
    '_import': !exists(json, 'import') ? undefined : json['import'],
  };
}

export function CreateListingCsvImportCommitResponseDataColumnsToJSON(value?: CreateListingCsvImportCommitResponseDataColumns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'header': value.header,
    'key': value.key,
    'import': value._import,
  };
}

