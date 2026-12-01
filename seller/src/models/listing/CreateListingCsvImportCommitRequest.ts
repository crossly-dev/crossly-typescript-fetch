import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCsvImportCommitRequest {
  /**
   * The CSV text, header row included.
   */
  csv: string;
  /**
   * Header → column key ("" skips the column). Headers left out are matched automatically.
   */
  mapping?: { [key: string]: string; };
}

export function CreateListingCsvImportCommitRequestFromJSON(json: any): CreateListingCsvImportCommitRequest {
  return CreateListingCsvImportCommitRequestFromJSONTyped(json, false);
}

export function CreateListingCsvImportCommitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportCommitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'csv': json['csv'],
    'mapping': !exists(json, 'mapping') ? undefined : json['mapping'],
  };
}

export function CreateListingCsvImportCommitRequestToJSON(value?: CreateListingCsvImportCommitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'csv': value.csv,
    'mapping': value.mapping,
  };
}

