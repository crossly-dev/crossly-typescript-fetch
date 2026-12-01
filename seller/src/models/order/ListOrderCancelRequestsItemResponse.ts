import { exists, mapValues } from '../../runtime.ts';
export interface ListOrderCancelRequestsItemResponse {
  decision: ListOrderCancelRequestsItemResponseDecisionEnum;
  reason?: string | null;
  /**
   * ISO.
   */
  at: string;
  /**
   * The person who answered (a teammate acting in the store, else the owner).
   */
  by?: string | null;
  /**
   * The answer reached the marketplace (an approve Crossly cancelled there); false = the seller still has to.
   */
  onPlatform: boolean;
}

export enum ListOrderCancelRequestsItemResponseDecisionEnum {
  Declined = 'declined',
  Approved = 'approved'
}

export function ListOrderCancelRequestsItemResponseFromJSON(json: any): ListOrderCancelRequestsItemResponse {
  return ListOrderCancelRequestsItemResponseFromJSONTyped(json, false);
}

export function ListOrderCancelRequestsItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderCancelRequestsItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'at': json['at'],
    'by': !exists(json, 'by') ? undefined : json['by'],
    'onPlatform': json['onPlatform'],
  };
}

export function ListOrderCancelRequestsItemResponseToJSON(value?: ListOrderCancelRequestsItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
    'reason': value.reason,
    'at': value.at,
    'by': value.by,
    'onPlatform': value.onPlatform,
  };
}

