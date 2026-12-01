import { exists, mapValues } from '../../runtime.ts';
import {
  ListWeb3LaunchesItem,
  ListWeb3LaunchesItemFromJSON,
  ListWeb3LaunchesItemFromJSONTyped,
  ListWeb3LaunchesItemToJSON,
} from './ListWeb3LaunchesItem.ts';

export interface UpdateWeb3LaunchResponse {
  data: ListWeb3LaunchesItem;
}

export function UpdateWeb3LaunchResponseFromJSON(json: any): UpdateWeb3LaunchResponse {
  return UpdateWeb3LaunchResponseFromJSONTyped(json, false);
}

export function UpdateWeb3LaunchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3LaunchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWeb3LaunchesItemFromJSON(json['data']),
  };
}

export function UpdateWeb3LaunchResponseToJSON(value?: UpdateWeb3LaunchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWeb3LaunchesItemToJSON(value.data),
  };
}

