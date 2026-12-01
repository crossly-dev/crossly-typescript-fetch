import { exists, mapValues } from '../../runtime.ts';
export interface DeveloperAppCertificationResponseDataLastRun {
  id: string;
  phase: string;
  finishedAt?: string | null;
}

export function DeveloperAppCertificationResponseDataLastRunFromJSON(json: any): DeveloperAppCertificationResponseDataLastRun {
  return DeveloperAppCertificationResponseDataLastRunFromJSONTyped(json, false);
}

export function DeveloperAppCertificationResponseDataLastRunFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppCertificationResponseDataLastRun {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'phase': json['phase'],
    'finishedAt': !exists(json, 'finishedAt') ? undefined : json['finishedAt'],
  };
}

export function DeveloperAppCertificationResponseDataLastRunToJSON(value?: DeveloperAppCertificationResponseDataLastRun | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'phase': value.phase,
    'finishedAt': value.finishedAt,
  };
}

