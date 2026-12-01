import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGroupBuyCancelResponseData,
  CreateGroupBuyCancelResponseDataFromJSON,
  CreateGroupBuyCancelResponseDataFromJSONTyped,
  CreateGroupBuyCancelResponseDataToJSON,
} from './CreateGroupBuyCancelResponseData.ts';

export interface CreateGroupBuyCancelResponse {
  data: CreateGroupBuyCancelResponseData;
}

export function CreateGroupBuyCancelResponseFromJSON(json: any): CreateGroupBuyCancelResponse {
  return CreateGroupBuyCancelResponseFromJSONTyped(json, false);
}

export function CreateGroupBuyCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGroupBuyCancelResponseDataFromJSON(json['data']),
  };
}

export function CreateGroupBuyCancelResponseToJSON(value?: CreateGroupBuyCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGroupBuyCancelResponseDataToJSON(value.data),
  };
}

