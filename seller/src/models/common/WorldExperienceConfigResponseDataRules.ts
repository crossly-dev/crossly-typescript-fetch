import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperimentsItemTargeting,
  ListWorldExperienceExperimentsItemTargetingFromJSON,
  ListWorldExperienceExperimentsItemTargetingFromJSONTyped,
  ListWorldExperienceExperimentsItemTargetingToJSON,
} from '../world/ListWorldExperienceExperimentsItemTargeting.ts';

export interface WorldExperienceConfigResponseDataRules {
  id: string;
  description?: string | null;
  when: ListWorldExperienceExperimentsItemTargeting;
  values: { [key: string]: any; };
}

export function WorldExperienceConfigResponseDataRulesFromJSON(json: any): WorldExperienceConfigResponseDataRules {
  return WorldExperienceConfigResponseDataRulesFromJSONTyped(json, false);
}

export function WorldExperienceConfigResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceConfigResponseDataRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'when': ListWorldExperienceExperimentsItemTargetingFromJSON(json['when']),
    'values': json['values'],
  };
}

export function WorldExperienceConfigResponseDataRulesToJSON(value?: WorldExperienceConfigResponseDataRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'description': value.description,
    'when': ListWorldExperienceExperimentsItemTargetingToJSON(value.when),
    'values': value.values,
  };
}

