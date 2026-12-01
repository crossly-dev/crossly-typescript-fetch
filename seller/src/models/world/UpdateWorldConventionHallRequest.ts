import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldConventionHallRequest {
  doc: any | null;
  expectedVersion: number;
}

export function UpdateWorldConventionHallRequestFromJSON(json: any): UpdateWorldConventionHallRequest {
  return UpdateWorldConventionHallRequestFromJSONTyped(json, false);
}

export function UpdateWorldConventionHallRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionHallRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'doc': json['doc'],
    'expectedVersion': json['expectedVersion'],
  };
}

export function UpdateWorldConventionHallRequestToJSON(value?: UpdateWorldConventionHallRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'doc': value.doc,
    'expectedVersion': value.expectedVersion,
  };
}

