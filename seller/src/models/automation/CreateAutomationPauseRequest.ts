import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationPauseRequest {
  until?: string | null;
}

export function CreateAutomationPauseRequestFromJSON(json: any): CreateAutomationPauseRequest {
  return CreateAutomationPauseRequestFromJSONTyped(json, false);
}

export function CreateAutomationPauseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationPauseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'until': !exists(json, 'until') ? undefined : json['until'],
  };
}

export function CreateAutomationPauseRequestToJSON(value?: CreateAutomationPauseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'until': value.until,
  };
}

