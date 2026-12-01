import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoRequestDeclineRequest {
  note?: string | null;
}

export function CreateVideoRequestDeclineRequestFromJSON(json: any): CreateVideoRequestDeclineRequest {
  return CreateVideoRequestDeclineRequestFromJSONTyped(json, false);
}

export function CreateVideoRequestDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestDeclineRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVideoRequestDeclineRequestToJSON(value?: CreateVideoRequestDeclineRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
  };
}

