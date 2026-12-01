import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingRepaymentsItem,
  ListFundingRepaymentsItemFromJSON,
  ListFundingRepaymentsItemFromJSONTyped,
  ListFundingRepaymentsItemToJSON,
} from './ListFundingRepaymentsItem.ts';

export interface CreateFundingRepayResponseData {
  repayment: ListFundingRepaymentsItem;
  clientSecret?: string | null;
  paymentIntentId: string;
  checkoutUrl: any | null;
}

export function CreateFundingRepayResponseDataFromJSON(json: any): CreateFundingRepayResponseData {
  return CreateFundingRepayResponseDataFromJSONTyped(json, false);
}

export function CreateFundingRepayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingRepayResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'repayment': ListFundingRepaymentsItemFromJSON(json['repayment']),
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paymentIntentId': json['paymentIntentId'],
    'checkoutUrl': json['checkoutUrl'],
  };
}

export function CreateFundingRepayResponseDataToJSON(value?: CreateFundingRepayResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'repayment': ListFundingRepaymentsItemToJSON(value.repayment),
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
    'checkoutUrl': value.checkoutUrl,
  };
}

