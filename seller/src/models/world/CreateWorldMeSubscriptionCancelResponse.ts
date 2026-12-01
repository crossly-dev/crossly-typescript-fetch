import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldMeSubscriptionsItem,
  ListWorldMeSubscriptionsItemFromJSON,
  ListWorldMeSubscriptionsItemFromJSONTyped,
  ListWorldMeSubscriptionsItemToJSON,
} from './ListWorldMeSubscriptionsItem.ts';

export interface CreateWorldMeSubscriptionCancelResponse {
  data: ListWorldMeSubscriptionsItem;
}

export function CreateWorldMeSubscriptionCancelResponseFromJSON(json: any): CreateWorldMeSubscriptionCancelResponse {
  return CreateWorldMeSubscriptionCancelResponseFromJSONTyped(json, false);
}

export function CreateWorldMeSubscriptionCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeSubscriptionCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldMeSubscriptionsItemFromJSON(json['data']),
  };
}

export function CreateWorldMeSubscriptionCancelResponseToJSON(value?: CreateWorldMeSubscriptionCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldMeSubscriptionsItemToJSON(value.data),
  };
}

