import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxWalletPaymentResolveRequest {
  decision: CreateCbxWalletPaymentResolveRequestDecisionEnum;
  note: string;
  /**
   * Who reviewed it, as the MERCHANT identifies them.
   * 
   * Opaque and unverifiable, and it has to be. This surface
   * authenticates a `cbx_` merchant key, not a Crossly user session —
   * there is no person for us to authenticate, because the reviewer
   * works for the merchant. Asking them to name the reviewer and
   * storing it verbatim is honest; inventing an identity from the API
   * key would record a credential as if it were a person.
   */
  reviewedBy: string;
}

export enum CreateCbxWalletPaymentResolveRequestDecisionEnum {
  Release = 'release',
  Refuse = 'refuse'
}

export function CreateCbxWalletPaymentResolveRequestFromJSON(json: any): CreateCbxWalletPaymentResolveRequest {
  return CreateCbxWalletPaymentResolveRequestFromJSONTyped(json, false);
}

export function CreateCbxWalletPaymentResolveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletPaymentResolveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
    'note': json['note'],
    'reviewedBy': json['reviewedBy'],
  };
}

export function CreateCbxWalletPaymentResolveRequestToJSON(value?: CreateCbxWalletPaymentResolveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
    'note': value.note,
    'reviewedBy': value.reviewedBy,
  };
}

