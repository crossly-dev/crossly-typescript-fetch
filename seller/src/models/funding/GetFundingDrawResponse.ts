import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingDrawsItem,
  ListFundingDrawsItemFromJSON,
  ListFundingDrawsItemFromJSONTyped,
  ListFundingDrawsItemToJSON,
} from './ListFundingDrawsItem.ts';

export interface GetFundingDrawResponse {
  data: ListFundingDrawsItem;
}

export function GetFundingDrawResponseFromJSON(json: any): GetFundingDrawResponse {
  return GetFundingDrawResponseFromJSONTyped(json, false);
}

export function GetFundingDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingDrawResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListFundingDrawsItemFromJSON(json['data']),
  };
}

export function GetFundingDrawResponseToJSON(value?: GetFundingDrawResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListFundingDrawsItemToJSON(value.data),
  };
}

