import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint {
  rule: string;
  severity: CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintSeverityEnum;
  message: string;
  /**
   * What to do instead, in words.
   */
  fix?: string | null;
  from: number;
  to: number;
  line: number;
  column: number;
}

export enum CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintSeverityEnum {
  Warning = 'warning',
  Error = 'error'
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint {
  return CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': json['rule'],
    'severity': json['severity'],
    'message': json['message'],
    'fix': !exists(json, 'fix') ? undefined : json['fix'],
    'from': json['from'],
    'to': json['to'],
    'line': json['line'],
    'column': json['column'],
  };
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': value.rule,
    'severity': value.severity,
    'message': value.message,
    'fix': value.fix,
    'from': value.from,
    'to': value.to,
    'line': value.line,
    'column': value.column,
  };
}

