import { exists, mapValues } from '../../runtime.ts';
import {
  ListConnectionEmailItem,
  ListConnectionEmailItemFromJSON,
  ListConnectionEmailItemFromJSONTyped,
  ListConnectionEmailItemToJSON,
} from './ListConnectionEmailItem.ts';

export interface UpdateConnectionEmailResponse {
  data: ListConnectionEmailItem;
}

export function UpdateConnectionEmailResponseFromJSON(json: any): UpdateConnectionEmailResponse {
  return UpdateConnectionEmailResponseFromJSONTyped(json, false);
}

export function UpdateConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionEmailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListConnectionEmailItemFromJSON(json['data']),
  };
}

export function UpdateConnectionEmailResponseToJSON(value?: UpdateConnectionEmailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListConnectionEmailItemToJSON(value.data),
  };
}

