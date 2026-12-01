import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCaseCounterRequest {
  /**
   * The refund you are asking for, in cents.
   */
  amountCents: number;
  /**
   * Optional note to the seller.
   */
  note?: string;
}

export function CreateBuyerCaseCounterRequestFromJSON(json: any): CreateBuyerCaseCounterRequest {
  return CreateBuyerCaseCounterRequestFromJSONTyped(json, false);
}

export function CreateBuyerCaseCounterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCaseCounterRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateBuyerCaseCounterRequestToJSON(value?: CreateBuyerCaseCounterRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'note': value.note,
  };
}

