import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteListingWordRuleResponseData,
  DeleteListingWordRuleResponseDataFromJSON,
  DeleteListingWordRuleResponseDataFromJSONTyped,
  DeleteListingWordRuleResponseDataToJSON,
} from './DeleteListingWordRuleResponseData.ts';

export interface DeleteListingWordRuleResponse {
  data: DeleteListingWordRuleResponseData;
}

export function DeleteListingWordRuleResponseFromJSON(json: any): DeleteListingWordRuleResponse {
  return DeleteListingWordRuleResponseFromJSONTyped(json, false);
}

export function DeleteListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingWordRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteListingWordRuleResponseDataFromJSON(json['data']),
  };
}

export function DeleteListingWordRuleResponseToJSON(value?: DeleteListingWordRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteListingWordRuleResponseDataToJSON(value.data),
  };
}

