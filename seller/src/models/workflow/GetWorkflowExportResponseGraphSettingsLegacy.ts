import { exists, mapValues } from '../../runtime.ts';
/**
 * Set on a workflow converted from a legacy automation rule / chain (docs/WORKFLOWS.md §10): which legacy row it
 * came from and that row's definition at conversion time. Clients keep it untouched.
 */
export interface GetWorkflowExportResponseGraphSettingsLegacy {
  ref: string;
  fingerprint: string;
  /**
   * Run count the old engine had recorded (rules).
   */
  runCount?: number | null;
  convertedAt: string;
}

export function GetWorkflowExportResponseGraphSettingsLegacyFromJSON(json: any): GetWorkflowExportResponseGraphSettingsLegacy {
  return GetWorkflowExportResponseGraphSettingsLegacyFromJSONTyped(json, false);
}

export function GetWorkflowExportResponseGraphSettingsLegacyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraphSettingsLegacy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'fingerprint': json['fingerprint'],
    'runCount': !exists(json, 'runCount') ? undefined : json['runCount'],
    'convertedAt': json['convertedAt'],
  };
}

export function GetWorkflowExportResponseGraphSettingsLegacyToJSON(value?: GetWorkflowExportResponseGraphSettingsLegacy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'fingerprint': value.fingerprint,
    'runCount': value.runCount,
    'convertedAt': value.convertedAt,
  };
}

