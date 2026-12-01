import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerGroupBuyJoinResponseData,
  CreateBuyerGroupBuyJoinResponseDataFromJSON,
  CreateBuyerGroupBuyJoinResponseDataFromJSONTyped,
  CreateBuyerGroupBuyJoinResponseDataToJSON,
} from './CreateBuyerGroupBuyJoinResponseData.ts';

export interface CreateBuyerGroupBuyJoinResponse {
  data: CreateBuyerGroupBuyJoinResponseData;
}

export function CreateBuyerGroupBuyJoinResponseFromJSON(json: any): CreateBuyerGroupBuyJoinResponse {
  return CreateBuyerGroupBuyJoinResponseFromJSONTyped(json, false);
}

export function CreateBuyerGroupBuyJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGroupBuyJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerGroupBuyJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerGroupBuyJoinResponseToJSON(value?: CreateBuyerGroupBuyJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerGroupBuyJoinResponseDataToJSON(value.data),
  };
}

