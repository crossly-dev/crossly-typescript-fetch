import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldConventionsItem,
  ListWorldConventionsItemFromJSON,
  ListWorldConventionsItemFromJSONTyped,
  ListWorldConventionsItemToJSON,
} from './ListWorldConventionsItem.ts';

export interface GetWorldConventionResponse {
  data: ListWorldConventionsItem;
}

export function GetWorldConventionResponseFromJSON(json: any): GetWorldConventionResponse {
  return GetWorldConventionResponseFromJSONTyped(json, false);
}

export function GetWorldConventionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldConventionsItemFromJSON(json['data']),
  };
}

export function GetWorldConventionResponseToJSON(value?: GetWorldConventionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldConventionsItemToJSON(value.data),
  };
}

