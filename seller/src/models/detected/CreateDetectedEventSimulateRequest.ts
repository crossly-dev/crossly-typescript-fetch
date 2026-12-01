import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventSimulateRequest {
  event: { [key: string]: any; };
  rules?: Array<{ [key: string]: any; }>;
}

export function CreateDetectedEventSimulateRequestFromJSON(json: any): CreateDetectedEventSimulateRequest {
  return CreateDetectedEventSimulateRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'event': json['event'],
    'rules': !exists(json, 'rules') ? undefined : json['rules'],
  };
}

export function CreateDetectedEventSimulateRequestToJSON(value?: CreateDetectedEventSimulateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'event': value.event,
    'rules': value.rules,
  };
}

