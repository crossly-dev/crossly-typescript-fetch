import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFieldRulePreviewResponseData,
  CreateFieldRulePreviewResponseDataFromJSON,
  CreateFieldRulePreviewResponseDataFromJSONTyped,
  CreateFieldRulePreviewResponseDataToJSON,
} from './CreateFieldRulePreviewResponseData.ts';

export interface CreateFieldRulePreviewResponse {
  data: CreateFieldRulePreviewResponseData;
}

export function CreateFieldRulePreviewResponseFromJSON(json: any): CreateFieldRulePreviewResponse {
  return CreateFieldRulePreviewResponseFromJSONTyped(json, false);
}

export function CreateFieldRulePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFieldRulePreviewResponseDataFromJSON(json['data']),
  };
}

export function CreateFieldRulePreviewResponseToJSON(value?: CreateFieldRulePreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFieldRulePreviewResponseDataToJSON(value.data),
  };
}

