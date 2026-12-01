import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceExperienceEventsItem,
  ListWorldExperienceExperienceEventsItemFromJSON,
  ListWorldExperienceExperienceEventsItemFromJSONTyped,
  ListWorldExperienceExperienceEventsItemToJSON,
} from '../world/ListWorldExperienceExperienceEventsItem.ts';

export interface WorldExperienceExperienceEventResponse {
  data: ListWorldExperienceExperienceEventsItem;
}

export function WorldExperienceExperienceEventResponseFromJSON(json: any): WorldExperienceExperienceEventResponse {
  return WorldExperienceExperienceEventResponseFromJSONTyped(json, false);
}

export function WorldExperienceExperienceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceExperienceEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceExperienceEventsItemFromJSON(json['data']),
  };
}

export function WorldExperienceExperienceEventResponseToJSON(value?: WorldExperienceExperienceEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceExperienceEventsItemToJSON(value.data),
  };
}

