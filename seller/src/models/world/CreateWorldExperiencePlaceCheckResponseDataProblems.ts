import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlaceCheckResponseDataProblems {
  id: string;
  severity: CreateWorldExperiencePlaceCheckResponseDataProblemsSeverityEnum;
  source: CreateWorldExperiencePlaceCheckResponseDataProblemsSourceEnum;
  message: string;
  fix?: string | null;
  /**
   * Dotted instance path the problem is about ("ServerScripts.Main").
   */
  path?: string | null;
  rule?: string | null;
  line?: number | null;
  column?: number | null;
}

export enum CreateWorldExperiencePlaceCheckResponseDataProblemsSeverityEnum {
  Warning = 'warning',
  Error = 'error'
}/**
*/
export enum CreateWorldExperiencePlaceCheckResponseDataProblemsSourceEnum {
  Settings = 'settings',
  Budget = 'budget',
  Place = 'place',
  Script = 'script',
  Commerce = 'commerce',
  Ui = 'ui'
}

export function CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON(json: any): CreateWorldExperiencePlaceCheckResponseDataProblems {
  return CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCheckResponseDataProblems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'severity': json['severity'],
    'source': json['source'],
    'message': json['message'],
    'fix': !exists(json, 'fix') ? undefined : json['fix'],
    'path': !exists(json, 'path') ? undefined : json['path'],
    'rule': !exists(json, 'rule') ? undefined : json['rule'],
    'line': !exists(json, 'line') ? undefined : json['line'],
    'column': !exists(json, 'column') ? undefined : json['column'],
  };
}

export function CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON(value?: CreateWorldExperiencePlaceCheckResponseDataProblems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'severity': value.severity,
    'source': value.source,
    'message': value.message,
    'fix': value.fix,
    'path': value.path,
    'rule': value.rule,
    'line': value.line,
    'column': value.column,
  };
}

