import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceRewardTopupsItem,
  ListWorldExperienceRewardTopupsItemFromJSON,
  ListWorldExperienceRewardTopupsItemFromJSONTyped,
  ListWorldExperienceRewardTopupsItemToJSON,
} from './ListWorldExperienceRewardTopupsItem.ts';

export interface CreateWorldExperienceRewardTopupResponse {
  data: ListWorldExperienceRewardTopupsItem;
}

export function CreateWorldExperienceRewardTopupResponseFromJSON(json: any): CreateWorldExperienceRewardTopupResponse {
  return CreateWorldExperienceRewardTopupResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardTopupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardTopupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceRewardTopupsItemFromJSON(json['data']),
  };
}

export function CreateWorldExperienceRewardTopupResponseToJSON(value?: CreateWorldExperienceRewardTopupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceRewardTopupsItemToJSON(value.data),
  };
}

