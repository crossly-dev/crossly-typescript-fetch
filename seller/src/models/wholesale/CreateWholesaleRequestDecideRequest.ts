import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleRequestDecideRequest {
  decision: CreateWholesaleRequestDecideRequestDecisionEnum;
  declineReason?: string;
  /**
   * Approve straight into a customer group (its rate applies at once).
   */
  groupId?: string;
  /**
   * Approve into more of the seller's catalogs than the one asked for (each must be the seller's own).
   */
  catalogIds?: Array<string>;
}

export enum CreateWholesaleRequestDecideRequestDecisionEnum {
  Decline = 'decline',
  Approve = 'approve'
}

export function CreateWholesaleRequestDecideRequestFromJSON(json: any): CreateWholesaleRequestDecideRequest {
  return CreateWholesaleRequestDecideRequestFromJSONTyped(json, false);
}

export function CreateWholesaleRequestDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleRequestDecideRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
    'declineReason': !exists(json, 'declineReason') ? undefined : json['declineReason'],
    'groupId': !exists(json, 'groupId') ? undefined : json['groupId'],
    'catalogIds': !exists(json, 'catalogIds') ? undefined : json['catalogIds'],
  };
}

export function CreateWholesaleRequestDecideRequestToJSON(value?: CreateWholesaleRequestDecideRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
    'declineReason': value.declineReason,
    'groupId': value.groupId,
    'catalogIds': value.catalogIds,
  };
}

