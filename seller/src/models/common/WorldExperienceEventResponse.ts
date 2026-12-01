import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceEventsItem,
  ListWorldExperienceEventsItemFromJSON,
  ListWorldExperienceEventsItemFromJSONTyped,
  ListWorldExperienceEventsItemToJSON,
} from '../world/ListWorldExperienceEventsItem.ts';

export interface WorldExperienceEventResponse {
  data: ListWorldExperienceEventsItem;
}

export function WorldExperienceEventResponseFromJSON(json: any): WorldExperienceEventResponse {
  return WorldExperienceEventResponseFromJSONTyped(json, false);
}

export function WorldExperienceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceEventsItemFromJSON(json['data']),
  };
}

export function WorldExperienceEventResponseToJSON(value?: WorldExperienceEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceEventsItemToJSON(value.data),
  };
}

