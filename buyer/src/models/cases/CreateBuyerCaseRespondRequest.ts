import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCaseRespondRequest {
  /**
   * accept = take the refund; reject = send it back to the seller.
   */
  decision: CreateBuyerCaseRespondRequestDecisionEnum;
}

export enum CreateBuyerCaseRespondRequestDecisionEnum {
  Accept = 'accept',
  Reject = 'reject'
}

export function CreateBuyerCaseRespondRequestFromJSON(json: any): CreateBuyerCaseRespondRequest {
  return CreateBuyerCaseRespondRequestFromJSONTyped(json, false);
}

export function CreateBuyerCaseRespondRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCaseRespondRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
  };
}

export function CreateBuyerCaseRespondRequestToJSON(value?: CreateBuyerCaseRespondRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
  };
}

