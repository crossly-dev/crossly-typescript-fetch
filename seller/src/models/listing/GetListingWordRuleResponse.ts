import { exists, mapValues } from '../../runtime.ts';
import {
  GetListingWordRuleResponseData,
  GetListingWordRuleResponseDataFromJSON,
  GetListingWordRuleResponseDataFromJSONTyped,
  GetListingWordRuleResponseDataToJSON,
} from './GetListingWordRuleResponseData.ts';

export interface GetListingWordRuleResponse {
  data: GetListingWordRuleResponseData;
}

export function GetListingWordRuleResponseFromJSON(json: any): GetListingWordRuleResponse {
  return GetListingWordRuleResponseFromJSONTyped(json, false);
}

export function GetListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingWordRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetListingWordRuleResponseDataFromJSON(json['data']),
  };
}

export function GetListingWordRuleResponseToJSON(value?: GetListingWordRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetListingWordRuleResponseDataToJSON(value.data),
  };
}

