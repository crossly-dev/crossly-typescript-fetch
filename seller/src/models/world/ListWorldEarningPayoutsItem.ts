import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldEarningPayoutsItem {
  id: string;
  period: string;
  amountCents: number;
  status: string;
  failure?: string | null;
  /**
   * 'creator' or 'own_connect_fallback' (1057); null on payouts from before it.
   */
  destinationKind?: ListWorldEarningPayoutsItemDestinationKindEnum;
  createdAt: string;
  paidAt?: string | null;
}

export enum ListWorldEarningPayoutsItemDestinationKindEnum {
  Creator = 'creator',
  OwnConnectFallback = 'own_connect_fallback'
}

export function ListWorldEarningPayoutsItemFromJSON(json: any): ListWorldEarningPayoutsItem {
  return ListWorldEarningPayoutsItemFromJSONTyped(json, false);
}

export function ListWorldEarningPayoutsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningPayoutsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'period': json['period'],
    'amountCents': json['amountCents'],
    'status': json['status'],
    'failure': !exists(json, 'failure') ? undefined : json['failure'],
    'destinationKind': !exists(json, 'destinationKind') ? undefined : json['destinationKind'],
    'createdAt': json['createdAt'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
  };
}

export function ListWorldEarningPayoutsItemToJSON(value?: ListWorldEarningPayoutsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'period': value.period,
    'amountCents': value.amountCents,
    'status': value.status,
    'failure': value.failure,
    'destinationKind': value.destinationKind,
    'createdAt': value.createdAt,
    'paidAt': value.paidAt,
  };
}

