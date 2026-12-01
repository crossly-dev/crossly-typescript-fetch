import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceConfigValueRequest {
  set?: { [key: string]: any; };
  remove?: Array<string>;
  note?: string;
}

export function UpdateWorldExperienceConfigValueRequestFromJSON(json: any): UpdateWorldExperienceConfigValueRequest {
  return UpdateWorldExperienceConfigValueRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceConfigValueRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceConfigValueRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': !exists(json, 'set') ? undefined : json['set'],
    'remove': !exists(json, 'remove') ? undefined : json['remove'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function UpdateWorldExperienceConfigValueRequestToJSON(value?: UpdateWorldExperienceConfigValueRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'remove': value.remove,
    'note': value.note,
  };
}

