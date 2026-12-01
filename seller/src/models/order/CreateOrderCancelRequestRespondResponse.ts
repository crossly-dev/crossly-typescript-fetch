import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderCancelRequestsItem,
  ListOrderCancelRequestsItemFromJSON,
  ListOrderCancelRequestsItemFromJSONTyped,
  ListOrderCancelRequestsItemToJSON,
} from './ListOrderCancelRequestsItem.ts';

export interface CreateOrderCancelRequestRespondResponse {
  request: ListOrderCancelRequestsItem;
  /**
   * The answer reached the marketplace.
   */
  platformDone: boolean;
  /**
   * What the seller still has to do on the marketplace, in a sentence; null when nothing.
   */
  nextStep?: string | null;
}

export function CreateOrderCancelRequestRespondResponseFromJSON(json: any): CreateOrderCancelRequestRespondResponse {
  return CreateOrderCancelRequestRespondResponseFromJSONTyped(json, false);
}

export function CreateOrderCancelRequestRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelRequestRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'request': ListOrderCancelRequestsItemFromJSON(json['request']),
    'platformDone': json['platformDone'],
    'nextStep': !exists(json, 'nextStep') ? undefined : json['nextStep'],
  };
}

export function CreateOrderCancelRequestRespondResponseToJSON(value?: CreateOrderCancelRequestRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'request': ListOrderCancelRequestsItemToJSON(value.request),
    'platformDone': value.platformDone,
    'nextStep': value.nextStep,
  };
}

