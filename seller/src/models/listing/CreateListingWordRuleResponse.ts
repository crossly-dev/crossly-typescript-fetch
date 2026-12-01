import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingWordRuleResponseData,
  CreateListingWordRuleResponseDataFromJSON,
  CreateListingWordRuleResponseDataFromJSONTyped,
  CreateListingWordRuleResponseDataToJSON,
} from './CreateListingWordRuleResponseData.ts';

export interface CreateListingWordRuleResponse {
  data: CreateListingWordRuleResponseData;
}

export function CreateListingWordRuleResponseFromJSON(json: any): CreateListingWordRuleResponse {
  return CreateListingWordRuleResponseFromJSONTyped(json, false);
}

export function CreateListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingWordRuleResponseDataFromJSON(json['data']),
  };
}

export function CreateListingWordRuleResponseToJSON(value?: CreateListingWordRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingWordRuleResponseDataToJSON(value.data),
  };
}

