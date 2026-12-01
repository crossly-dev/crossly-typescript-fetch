import { exists, mapValues } from '../../runtime.ts';
export interface ListCosmWithdrawalsItem {
  id: string;
  baseUnits: string;
  destinationAddress: string;
  status: string;
  signature?: string | null;
  failureReason?: string | null;
  requestedAt: string;
  resolvedAt?: string | null;
}

export function ListCosmWithdrawalsItemFromJSON(json: any): ListCosmWithdrawalsItem {
  return ListCosmWithdrawalsItemFromJSONTyped(json, false);
}

export function ListCosmWithdrawalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmWithdrawalsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'baseUnits': json['baseUnits'],
    'destinationAddress': json['destinationAddress'],
    'status': json['status'],
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'failureReason': !exists(json, 'failureReason') ? undefined : json['failureReason'],
    'requestedAt': json['requestedAt'],
    'resolvedAt': !exists(json, 'resolvedAt') ? undefined : json['resolvedAt'],
  };
}

export function ListCosmWithdrawalsItemToJSON(value?: ListCosmWithdrawalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'baseUnits': value.baseUnits,
    'destinationAddress': value.destinationAddress,
    'status': value.status,
    'signature': value.signature,
    'failureReason': value.failureReason,
    'requestedAt': value.requestedAt,
    'resolvedAt': value.resolvedAt,
  };
}

