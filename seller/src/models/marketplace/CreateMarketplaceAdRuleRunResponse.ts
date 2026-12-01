import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMarketplaceAdRuleRunResponseData,
  CreateMarketplaceAdRuleRunResponseDataFromJSON,
  CreateMarketplaceAdRuleRunResponseDataFromJSONTyped,
  CreateMarketplaceAdRuleRunResponseDataToJSON,
} from './CreateMarketplaceAdRuleRunResponseData.ts';

export interface CreateMarketplaceAdRuleRunResponse {
  data: CreateMarketplaceAdRuleRunResponseData;
}

export function CreateMarketplaceAdRuleRunResponseFromJSON(json: any): CreateMarketplaceAdRuleRunResponse {
  return CreateMarketplaceAdRuleRunResponseFromJSONTyped(json, false);
}

export function CreateMarketplaceAdRuleRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateMarketplaceAdRuleRunResponseDataFromJSON(json['data']),
  };
}

export function CreateMarketplaceAdRuleRunResponseToJSON(value?: CreateMarketplaceAdRuleRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateMarketplaceAdRuleRunResponseDataToJSON(value.data),
  };
}

