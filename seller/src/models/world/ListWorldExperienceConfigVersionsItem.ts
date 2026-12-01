import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceConfigResponseDataRules,
  WorldExperienceConfigResponseDataRulesFromJSON,
  WorldExperienceConfigResponseDataRulesFromJSONTyped,
  WorldExperienceConfigResponseDataRulesToJSON,
} from '../common/WorldExperienceConfigResponseDataRules.ts';

export interface ListWorldExperienceConfigVersionsItem {
  version: number;
  changedKeys: Array<string>;
  note: string;
  actor: string;
  createdAt: string;
  values: { [key: string]: any; };
  rules: Array<WorldExperienceConfigResponseDataRules>;
}

export function ListWorldExperienceConfigVersionsItemFromJSON(json: any): ListWorldExperienceConfigVersionsItem {
  return ListWorldExperienceConfigVersionsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceConfigVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceConfigVersionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'changedKeys': json['changedKeys'],
    'note': json['note'],
    'actor': json['actor'],
    'createdAt': json['createdAt'],
    'values': json['values'],
    'rules': ((json['rules'] as Array<any>).map(WorldExperienceConfigResponseDataRulesFromJSON)),
  };
}

export function ListWorldExperienceConfigVersionsItemToJSON(value?: ListWorldExperienceConfigVersionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'changedKeys': value.changedKeys,
    'note': value.note,
    'actor': value.actor,
    'createdAt': value.createdAt,
    'values': value.values,
    'rules': ((value.rules as Array<any>).map(WorldExperienceConfigResponseDataRulesToJSON)),
  };
}

