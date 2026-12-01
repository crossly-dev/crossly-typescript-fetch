import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceConfigRequest {
  values?: { [key: string]: any; };
  rules?: Array<any>;
  /**
   * The version you loaded; a newer save elsewhere answers 409 config_conflict.
   */
  baseVersion?: number;
  note?: string;
}

export function UpdateWorldExperienceConfigRequestFromJSON(json: any): UpdateWorldExperienceConfigRequest {
  return UpdateWorldExperienceConfigRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceConfigRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceConfigRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'values': !exists(json, 'values') ? undefined : json['values'],
    'rules': !exists(json, 'rules') ? undefined : json['rules'],
    'baseVersion': !exists(json, 'baseVersion') ? undefined : json['baseVersion'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function UpdateWorldExperienceConfigRequestToJSON(value?: UpdateWorldExperienceConfigRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'values': value.values,
    'rules': value.rules,
    'baseVersion': value.baseVersion,
    'note': value.note,
  };
}

