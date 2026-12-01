import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRulePreviewResponseData,
  CreatePromoRulePreviewResponseDataFromJSON,
  CreatePromoRulePreviewResponseDataFromJSONTyped,
  CreatePromoRulePreviewResponseDataToJSON,
} from './CreatePromoRulePreviewResponseData.ts';

export interface CreatePromoRulePreviewResponse {
  data: CreatePromoRulePreviewResponseData;
}

export function CreatePromoRulePreviewResponseFromJSON(json: any): CreatePromoRulePreviewResponse {
  return CreatePromoRulePreviewResponseFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePromoRulePreviewResponseDataFromJSON(json['data']),
  };
}

export function CreatePromoRulePreviewResponseToJSON(value?: CreatePromoRulePreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePromoRulePreviewResponseDataToJSON(value.data),
  };
}

