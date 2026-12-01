import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRulePlaceResponseDataItems,
  CreateDetectedEventRulePlaceResponseDataItemsFromJSON,
  CreateDetectedEventRulePlaceResponseDataItemsFromJSONTyped,
  CreateDetectedEventRulePlaceResponseDataItemsToJSON,
} from './CreateDetectedEventRulePlaceResponseDataItems.ts';
import {
  CreateDetectedEventRuleReorderResponseData,
  CreateDetectedEventRuleReorderResponseDataFromJSON,
  CreateDetectedEventRuleReorderResponseDataFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataToJSON,
} from './CreateDetectedEventRuleReorderResponseData.ts';

export interface CreateDetectedEventRulePlaceResponseData {
  rule: CreateDetectedEventRuleReorderResponseData;
  items: Array<CreateDetectedEventRulePlaceResponseDataItems>;
}

export function CreateDetectedEventRulePlaceResponseDataFromJSON(json: any): CreateDetectedEventRulePlaceResponseData {
  return CreateDetectedEventRulePlaceResponseDataFromJSONTyped(json, false);
}

export function CreateDetectedEventRulePlaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': CreateDetectedEventRuleReorderResponseDataFromJSON(json['rule']),
    'items': ((json['items'] as Array<any>).map(CreateDetectedEventRulePlaceResponseDataItemsFromJSON)),
  };
}

export function CreateDetectedEventRulePlaceResponseDataToJSON(value?: CreateDetectedEventRulePlaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': CreateDetectedEventRuleReorderResponseDataToJSON(value.rule),
    'items': ((value.items as Array<any>).map(CreateDetectedEventRulePlaceResponseDataItemsToJSON)),
  };
}

