import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAiKey {
  connected: boolean;
  provider?: string | null;
  model?: string | null;
  reason?: string | null;
}

export function GetWorldAttendantResponseDataAiKeyFromJSON(json: any): GetWorldAttendantResponseDataAiKey {
  return GetWorldAttendantResponseDataAiKeyFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAiKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAiKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connected': json['connected'],
    'provider': !exists(json, 'provider') ? undefined : json['provider'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetWorldAttendantResponseDataAiKeyToJSON(value?: GetWorldAttendantResponseDataAiKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connected': value.connected,
    'provider': value.provider,
    'model': value.model,
    'reason': value.reason,
  };
}

