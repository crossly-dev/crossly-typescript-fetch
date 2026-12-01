import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceLocalizationImportResponseDataIssues {
  line: number;
  column?: string | null;
  message: string;
  severity: CreateWorldExperienceLocalizationImportResponseDataIssuesSeverityEnum;
}

export enum CreateWorldExperienceLocalizationImportResponseDataIssuesSeverityEnum {
  Warning = 'warning',
  Error = 'error'
}

export function CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSON(json: any): CreateWorldExperienceLocalizationImportResponseDataIssues {
  return CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSONTyped(json, false);
}

export function CreateWorldExperienceLocalizationImportResponseDataIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceLocalizationImportResponseDataIssues {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'column': !exists(json, 'column') ? undefined : json['column'],
    'message': json['message'],
    'severity': json['severity'],
  };
}

export function CreateWorldExperienceLocalizationImportResponseDataIssuesToJSON(value?: CreateWorldExperienceLocalizationImportResponseDataIssues | null): any {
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
    'severity': value.severity,
  };
}

