import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDelistOutcomeRetryResponseData {
  saleId: string;
  platform: string;
  /**
   * `pending` = sent again; `already_delisted` = the row was no longer live, nothing to send.
   */
  code: CreateListingDelistOutcomeRetryResponseDataCodeEnum;
  message: string;
}

export enum CreateListingDelistOutcomeRetryResponseDataCodeEnum {
  Pending = 'pending',
  Delisted = 'delisted',
  DelistedAfterOfferCancel = 'delisted_after_offer_cancel',
  QtyDecremented = 'qty_decremented',
  NotListed = 'not_listed',
  AlreadyDelisted = 'already_delisted',
  DisabledByPolicy = 'disabled_by_policy',
  FailedConnection = 'failed_connection',
  FailedUnexpected = 'failed_unexpected'
}

export function CreateListingDelistOutcomeRetryResponseDataFromJSON(json: any): CreateListingDelistOutcomeRetryResponseData {
  return CreateListingDelistOutcomeRetryResponseDataFromJSONTyped(json, false);
}

export function CreateListingDelistOutcomeRetryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDelistOutcomeRetryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'saleId': json['saleId'],
    'platform': json['platform'],
    'code': json['code'],
    'message': json['message'],
  };
}

export function CreateListingDelistOutcomeRetryResponseDataToJSON(value?: CreateListingDelistOutcomeRetryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'saleId': value.saleId,
    'platform': value.platform,
    'code': value.code,
    'message': value.message,
  };
}

