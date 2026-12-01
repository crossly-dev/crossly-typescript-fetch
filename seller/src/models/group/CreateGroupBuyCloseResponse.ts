import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGroupBuyCloseResponseData,
  CreateGroupBuyCloseResponseDataFromJSON,
  CreateGroupBuyCloseResponseDataFromJSONTyped,
  CreateGroupBuyCloseResponseDataToJSON,
} from './CreateGroupBuyCloseResponseData.ts';

export interface CreateGroupBuyCloseResponse {
  data: CreateGroupBuyCloseResponseData;
}

export function CreateGroupBuyCloseResponseFromJSON(json: any): CreateGroupBuyCloseResponse {
  return CreateGroupBuyCloseResponseFromJSONTyped(json, false);
}

export function CreateGroupBuyCloseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCloseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateGroupBuyCloseResponseDataFromJSON(json['data']),
  };
}

export function CreateGroupBuyCloseResponseToJSON(value?: CreateGroupBuyCloseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateGroupBuyCloseResponseDataToJSON(value.data),
  };
}

