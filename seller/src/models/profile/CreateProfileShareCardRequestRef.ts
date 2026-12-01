import { exists, mapValues } from '../../runtime.ts';
export interface CreateProfileShareCardRequestRef {
  key?: string;
  timeframe?: string;
}

export function CreateProfileShareCardRequestRefFromJSON(json: any): CreateProfileShareCardRequestRef {
  return CreateProfileShareCardRequestRefFromJSONTyped(json, false);
}

export function CreateProfileShareCardRequestRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileShareCardRequestRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : json['key'],
    'timeframe': !exists(json, 'timeframe') ? undefined : json['timeframe'],
  };
}

export function CreateProfileShareCardRequestRefToJSON(value?: CreateProfileShareCardRequestRef | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'timeframe': value.timeframe,
  };
}

