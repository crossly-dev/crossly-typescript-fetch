import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceModerationResponseDataScanFindings {
  rule: GetWorldExperienceModerationResponseDataScanFindingsRuleEnum;
  severity: GetWorldExperienceModerationResponseDataScanFindingsSeverityEnum;
  path: string;
  line: number;
  column: number;
  message: string;
}

export enum GetWorldExperienceModerationResponseDataScanFindingsRuleEnum {
  DynamicCode = 'dynamic-code',
  SandboxReflection = 'sandbox-reflection',
  HostApi = 'host-api',
  Obfuscation = 'obfuscation',
  HiddenAdmin = 'hidden-admin',
  RandomGrant = 'random-grant'
}/**
*/
export enum GetWorldExperienceModerationResponseDataScanFindingsSeverityEnum {
  Flag = 'flag',
  Reject = 'reject'
}

export function GetWorldExperienceModerationResponseDataScanFindingsFromJSON(json: any): GetWorldExperienceModerationResponseDataScanFindings {
  return GetWorldExperienceModerationResponseDataScanFindingsFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationResponseDataScanFindingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataScanFindings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': json['rule'],
    'severity': json['severity'],
    'path': json['path'],
    'line': json['line'],
    'column': json['column'],
    'message': json['message'],
  };
}

export function GetWorldExperienceModerationResponseDataScanFindingsToJSON(value?: GetWorldExperienceModerationResponseDataScanFindings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': value.rule,
    'severity': value.severity,
    'path': value.path,
    'line': value.line,
    'column': value.column,
    'message': value.message,
  };
}

