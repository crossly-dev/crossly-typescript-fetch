import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleRequest,
  CreateDetectedEventRuleRequestFromJSON,
  CreateDetectedEventRuleRequestFromJSONTyped,
  CreateDetectedEventRuleRequestToJSON,
} from './CreateDetectedEventRuleRequest.ts';

export interface CreateDetectedEventRulePlaceRequest {
  rule: CreateDetectedEventRuleRequest;
  ids: Array<string>;
}

export function CreateDetectedEventRulePlaceRequestFromJSON(json: any): CreateDetectedEventRulePlaceRequest {
  return CreateDetectedEventRulePlaceRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventRulePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': CreateDetectedEventRuleRequestFromJSON(json['rule']),
    'ids': json['ids'],
  };
}

export function CreateDetectedEventRulePlaceRequestToJSON(value?: CreateDetectedEventRulePlaceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': CreateDetectedEventRuleRequestToJSON(value.rule),
    'ids': value.ids,
  };
}

