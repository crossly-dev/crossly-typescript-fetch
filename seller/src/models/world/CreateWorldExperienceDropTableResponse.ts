import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldExperienceDropTablesItem,
  ListWorldExperienceDropTablesItemFromJSON,
  ListWorldExperienceDropTablesItemFromJSONTyped,
  ListWorldExperienceDropTablesItemToJSON,
} from './ListWorldExperienceDropTablesItem.ts';

export interface CreateWorldExperienceDropTableResponse {
  data: ListWorldExperienceDropTablesItem;
}

export function CreateWorldExperienceDropTableResponseFromJSON(json: any): CreateWorldExperienceDropTableResponse {
  return CreateWorldExperienceDropTableResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceDropTableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDropTableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldExperienceDropTablesItemFromJSON(json['data']),
  };
}

export function CreateWorldExperienceDropTableResponseToJSON(value?: CreateWorldExperienceDropTableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldExperienceDropTablesItemToJSON(value.data),
  };
}

