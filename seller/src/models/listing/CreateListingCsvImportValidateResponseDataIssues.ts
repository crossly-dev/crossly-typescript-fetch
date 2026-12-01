import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingCsvImportValidateResponseDataIssues {
  /**
   * The spreadsheet line (the header is line 1).
   */
  line: number;
  /**
   * The header of the cell at fault, or null for the row as a whole.
   */
  column?: string | null;
  message: string;
}

export function CreateListingCsvImportValidateResponseDataIssuesFromJSON(json: any): CreateListingCsvImportValidateResponseDataIssues {
  return CreateListingCsvImportValidateResponseDataIssuesFromJSONTyped(json, false);
}

export function CreateListingCsvImportValidateResponseDataIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCsvImportValidateResponseDataIssues {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'column': !exists(json, 'column') ? undefined : json['column'],
    'message': json['message'],
  };
}

export function CreateListingCsvImportValidateResponseDataIssuesToJSON(value?: CreateListingCsvImportValidateResponseDataIssues | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'column': value.column,
    'message': value.message,
  };
}

