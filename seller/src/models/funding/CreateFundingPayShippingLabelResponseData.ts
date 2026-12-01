import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingReceiptsItem,
  ListFundingReceiptsItemFromJSON,
  ListFundingReceiptsItemFromJSONTyped,
  ListFundingReceiptsItemToJSON,
} from './ListFundingReceiptsItem.ts';

export interface CreateFundingPayShippingLabelResponseData {
  balanceAfterCents: any | null;
  receipt: ListFundingReceiptsItem;
  duplicate: boolean;
}

export function CreateFundingPayShippingLabelResponseDataFromJSON(json: any): CreateFundingPayShippingLabelResponseData {
  return CreateFundingPayShippingLabelResponseDataFromJSONTyped(json, false);
}

export function CreateFundingPayShippingLabelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayShippingLabelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'balanceAfterCents': json['balanceAfterCents'],
    'receipt': ListFundingReceiptsItemFromJSON(json['receipt']),
    'duplicate': json['duplicate'],
  };
}

export function CreateFundingPayShippingLabelResponseDataToJSON(value?: CreateFundingPayShippingLabelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'balanceAfterCents': value.balanceAfterCents,
    'receipt': ListFundingReceiptsItemToJSON(value.receipt),
    'duplicate': value.duplicate,
  };
}

