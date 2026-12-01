import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingWordRuleResponseData,
  CreateListingWordRuleResponseDataFromJSON,
  CreateListingWordRuleResponseDataFromJSONTyped,
  CreateListingWordRuleResponseDataToJSON,
} from './CreateListingWordRuleResponseData.ts';

export interface GetListingWordRuleResponseData {
  rules: Array<CreateListingWordRuleResponseData>;
}

export function GetListingWordRuleResponseDataFromJSON(json: any): GetListingWordRuleResponseData {
  return GetListingWordRuleResponseDataFromJSONTyped(json, false);
}

export function GetListingWordRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingWordRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rules': ((json['rules'] as Array<any>).map(CreateListingWordRuleResponseDataFromJSON)),
  };
}

export function GetListingWordRuleResponseDataToJSON(value?: GetListingWordRuleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rules': ((value.rules as Array<any>).map(CreateListingWordRuleResponseDataToJSON)),
  };
}

