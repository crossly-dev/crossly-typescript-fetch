import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventSimulateImpactRequest {
  rules: Array<{ [key: string]: any; }>;
  days?: number;
}

export function CreateDetectedEventSimulateImpactRequestFromJSON(json: any): CreateDetectedEventSimulateImpactRequest {
  return CreateDetectedEventSimulateImpactRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rules': json['rules'],
    'days': !exists(json, 'days') ? undefined : json['days'],
  };
}

export function CreateDetectedEventSimulateImpactRequestToJSON(value?: CreateDetectedEventSimulateImpactRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rules': value.rules,
    'days': value.days,
  };
}

