import { exists, mapValues } from '../../runtime.ts';
import {
  ListFundingReceiptsItem,
  ListFundingReceiptsItemFromJSON,
  ListFundingReceiptsItemFromJSONTyped,
  ListFundingReceiptsItemToJSON,
} from './ListFundingReceiptsItem.ts';

export interface CreateFundingPayCrosslyFeeResponseData {
  receipt: ListFundingReceiptsItem;
  duplicate: boolean;
}

export function CreateFundingPayCrosslyFeeResponseDataFromJSON(json: any): CreateFundingPayCrosslyFeeResponseData {
  return CreateFundingPayCrosslyFeeResponseDataFromJSONTyped(json, false);
}

export function CreateFundingPayCrosslyFeeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receipt': ListFundingReceiptsItemFromJSON(json['receipt']),
    'duplicate': json['duplicate'],
  };
}

export function CreateFundingPayCrosslyFeeResponseDataToJSON(value?: CreateFundingPayCrosslyFeeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receipt': ListFundingReceiptsItemToJSON(value.receipt),
    'duplicate': value.duplicate,
  };
}

