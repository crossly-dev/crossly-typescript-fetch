import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSpendRequest {
  subjectId: string;
  /**
   * Gross tokens the user is spending, base units as a string.
   */
  baseUnits: any | null;
  /**
   * Your fee on this order, in cents. The margin the skim comes out of
   * and is capped against.
   */
  crosslyFeeCentsOnOrder: number;
  /**
   * Your order id. Makes a retried checkout a no-op.
   */
  externalId: string;
  /**
   * Override the oracle spot. Normally omit.
   */
  centsPerToken?: number;
}

export function CreateCbxSpendRequestFromJSON(json: any): CreateCbxSpendRequest {
  return CreateCbxSpendRequestFromJSONTyped(json, false);
}

export function CreateCbxSpendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'baseUnits': json['baseUnits'],
    'crosslyFeeCentsOnOrder': json['crosslyFeeCentsOnOrder'],
    'externalId': json['externalId'],
    'centsPerToken': !exists(json, 'centsPerToken') ? undefined : json['centsPerToken'],
  };
}

export function CreateCbxSpendRequestToJSON(value?: CreateCbxSpendRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'baseUnits': value.baseUnits,
    'crosslyFeeCentsOnOrder': value.crosslyFeeCentsOnOrder,
    'externalId': value.externalId,
    'centsPerToken': value.centsPerToken,
  };
}

