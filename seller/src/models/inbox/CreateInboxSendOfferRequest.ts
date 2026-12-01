import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxSendOfferRequest {
  amount: number;
  /**
   * Optional text sent with the offer; the marketplace shows it as a message of its own.
   */
  note?: string;
}

export function CreateInboxSendOfferRequestFromJSON(json: any): CreateInboxSendOfferRequest {
  return CreateInboxSendOfferRequestFromJSONTyped(json, false);
}

export function CreateInboxSendOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxSendOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amount': json['amount'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateInboxSendOfferRequestToJSON(value?: CreateInboxSendOfferRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amount': value.amount,
    'note': value.note,
  };
}

