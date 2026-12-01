import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingFlowsItem,
  ListMarketingFlowsItemFromJSON,
  ListMarketingFlowsItemFromJSONTyped,
  ListMarketingFlowsItemToJSON,
} from './ListMarketingFlowsItem.ts';

export interface UpdateMarketingFlowResponse {
  data: ListMarketingFlowsItem;
}

export function UpdateMarketingFlowResponseFromJSON(json: any): UpdateMarketingFlowResponse {
  return UpdateMarketingFlowResponseFromJSONTyped(json, false);
}

export function UpdateMarketingFlowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMarketingFlowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListMarketingFlowsItemFromJSON(json['data']),
  };
}

export function UpdateMarketingFlowResponseToJSON(value?: UpdateMarketingFlowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListMarketingFlowsItemToJSON(value.data),
  };
}

