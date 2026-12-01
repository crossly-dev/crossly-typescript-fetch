import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldParentalChildrenItemPlaytimeExperiences,
  ListWorldParentalChildrenItemPlaytimeExperiencesFromJSON,
  ListWorldParentalChildrenItemPlaytimeExperiencesFromJSONTyped,
  ListWorldParentalChildrenItemPlaytimeExperiencesToJSON,
} from './ListWorldParentalChildrenItemPlaytimeExperiences.ts';

export interface ListWorldParentalChildrenItemPlaytime {
  days: number;
  totalSeconds: number;
  experiences: Array<ListWorldParentalChildrenItemPlaytimeExperiences>;
}

export function ListWorldParentalChildrenItemPlaytimeFromJSON(json: any): ListWorldParentalChildrenItemPlaytime {
  return ListWorldParentalChildrenItemPlaytimeFromJSONTyped(json, false);
}

export function ListWorldParentalChildrenItemPlaytimeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldParentalChildrenItemPlaytime {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'totalSeconds': json['totalSeconds'],
    'experiences': ((json['experiences'] as Array<any>).map(ListWorldParentalChildrenItemPlaytimeExperiencesFromJSON)),
  };
}

export function ListWorldParentalChildrenItemPlaytimeToJSON(value?: ListWorldParentalChildrenItemPlaytime | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'totalSeconds': value.totalSeconds,
    'experiences': ((value.experiences as Array<any>).map(ListWorldParentalChildrenItemPlaytimeExperiencesToJSON)),
  };
}

