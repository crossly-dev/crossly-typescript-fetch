import { exists, mapValues } from '../../runtime.ts';
export interface CreateNotifyActionResponse {
  ok: boolean;
  message: string;
  kind: string;
}

export function CreateNotifyActionResponseFromJSON(json: any): CreateNotifyActionResponse {
  return CreateNotifyActionResponseFromJSONTyped(json, false);
}

export function CreateNotifyActionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNotifyActionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'message': json['message'],
    'kind': json['kind'],
  };
}

export function CreateNotifyActionResponseToJSON(value?: CreateNotifyActionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'message': value.message,
    'kind': value.kind,
  };
}

