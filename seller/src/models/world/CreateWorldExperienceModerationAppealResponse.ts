import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldAppealsItem,
  ListWorldAppealsItemFromJSON,
  ListWorldAppealsItemFromJSONTyped,
  ListWorldAppealsItemToJSON,
} from './ListWorldAppealsItem.ts';

export interface CreateWorldExperienceModerationAppealResponse {
  data: ListWorldAppealsItem;
}

export function CreateWorldExperienceModerationAppealResponseFromJSON(json: any): CreateWorldExperienceModerationAppealResponse {
  return CreateWorldExperienceModerationAppealResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceModerationAppealResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceModerationAppealResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldAppealsItemFromJSON(json['data']),
  };
}

export function CreateWorldExperienceModerationAppealResponseToJSON(value?: CreateWorldExperienceModerationAppealResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldAppealsItemToJSON(value.data),
  };
}

