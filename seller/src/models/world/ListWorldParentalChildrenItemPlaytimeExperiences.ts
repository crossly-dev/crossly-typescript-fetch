import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldParentalChildrenItemPlaytimeExperiences {
  experienceId: string;
  name: string;
  rating: string;
  seconds: number;
  sessions: number;
  lastPlayedAt?: string | null;
}

export function ListWorldParentalChildrenItemPlaytimeExperiencesFromJSON(json: any): ListWorldParentalChildrenItemPlaytimeExperiences {
  return ListWorldParentalChildrenItemPlaytimeExperiencesFromJSONTyped(json, false);
}

export function ListWorldParentalChildrenItemPlaytimeExperiencesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldParentalChildrenItemPlaytimeExperiences {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'name': json['name'],
    'rating': json['rating'],
    'seconds': json['seconds'],
    'sessions': json['sessions'],
    'lastPlayedAt': !exists(json, 'lastPlayedAt') ? undefined : json['lastPlayedAt'],
  };
}

export function ListWorldParentalChildrenItemPlaytimeExperiencesToJSON(value?: ListWorldParentalChildrenItemPlaytimeExperiences | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'name': value.name,
    'rating': value.rating,
    'seconds': value.seconds,
    'sessions': value.sessions,
    'lastPlayedAt': value.lastPlayedAt,
  };
}

