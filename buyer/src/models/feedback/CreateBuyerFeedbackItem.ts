import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerFeedbackItem {
  purchaseId: string;
  ok: boolean;
  error?: string | null;
}

export function CreateBuyerFeedbackItemFromJSON(json: any): CreateBuyerFeedbackItem {
  return CreateBuyerFeedbackItemFromJSONTyped(json, false);
}

export function CreateBuyerFeedbackItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'purchaseId': json['purchaseId'],
    'ok': json['ok'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function CreateBuyerFeedbackItemToJSON(value?: CreateBuyerFeedbackItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'purchaseId': value.purchaseId,
    'ok': value.ok,
    'error': value.error,
  };
}

