import { exists, mapValues } from '../../runtime.ts';
import {
  ListEventPolicyDecisionsItem,
  ListEventPolicyDecisionsItemFromJSON,
  ListEventPolicyDecisionsItemFromJSONTyped,
  ListEventPolicyDecisionsItemToJSON,
} from './ListEventPolicyDecisionsItem.ts';

export interface CreateEventPolicyDecisionConfirmResponseData {
  decision: ListEventPolicyDecisionsItem;
}

export function CreateEventPolicyDecisionConfirmResponseDataFromJSON(json: any): CreateEventPolicyDecisionConfirmResponseData {
  return CreateEventPolicyDecisionConfirmResponseDataFromJSONTyped(json, false);
}

export function CreateEventPolicyDecisionConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEventPolicyDecisionConfirmResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': ListEventPolicyDecisionsItemFromJSON(json['decision']),
  };
}

export function CreateEventPolicyDecisionConfirmResponseDataToJSON(value?: CreateEventPolicyDecisionConfirmResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': ListEventPolicyDecisionsItemToJSON(value.decision),
  };
}

