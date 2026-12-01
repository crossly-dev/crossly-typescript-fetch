import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperimentsItem,
  ListWorldExperienceExperimentsItemFromJSON,
  ListWorldExperienceExperimentsItemFromJSONTyped,
  ListWorldExperienceExperimentsItemToJSON,
} from '../world/ListWorldExperienceExperimentsItem.ts';

export interface WorldExperienceExperimentResponse {
  data: ListWorldExperienceExperimentsItem;
}

export function WorldExperienceExperimentResponseFromJSON(json: any): WorldExperienceExperimentResponse {
  return WorldExperienceExperimentResponseFromJSONTyped(json, false);
}

export function WorldExperienceExperimentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceExperimentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceExperimentsItemFromJSON(json['data']),
  };
}

export function WorldExperienceExperimentResponseToJSON(value?: WorldExperienceExperimentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceExperimentsItemToJSON(value.data),
  };
}

