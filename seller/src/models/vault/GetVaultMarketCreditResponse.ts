import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCreditResponseEvents,
  GetVaultMarketCreditResponseEventsFromJSON,
  GetVaultMarketCreditResponseEventsFromJSONTyped,
  GetVaultMarketCreditResponseEventsToJSON,
} from './GetVaultMarketCreditResponseEvents.ts';
import {
  GetVaultMarketCreditResponseUnits,
  GetVaultMarketCreditResponseUnitsFromJSON,
  GetVaultMarketCreditResponseUnitsFromJSONTyped,
  GetVaultMarketCreditResponseUnitsToJSON,
} from './GetVaultMarketCreditResponseUnits.ts';

export interface GetVaultMarketCreditResponse {
  events: Array<GetVaultMarketCreditResponseEvents>;
  id: string;
  kind: GetVaultMarketCreditResponseKindEnum;
  status: string;
  closeReason?: string | null;
  principalCents: number;
  outstandingCents: number;
  interestAccruedCents: number;
  interestPaidCents: number;
  owedCents: number;
  aprBps?: number | null;
  poolAprBps?: number | null;
  memberDiscountBps: number;
  collateralCents: number;
  ltvBps: number;
  maxLtvBps: number;
  liquidationLtvBps: number;
  /**
   * Below this collateral value the loan is called.
   */
  liquidationAtCents?: number | null;
  calledAt?: string | null;
  callReason?: string | null;
  sellFromAt?: string | null;
  interestFreeUntil?: string | null;
  dueAt?: string | null;
  shortfallCents: number;
  /**
   * A loss recognised while a sell-off rests on its floor unsold (0 otherwise).
   */
  writedownCents: number;
  openedAt?: string | null;
  closedAt?: string | null;
  createdAt: string;
  units: Array<GetVaultMarketCreditResponseUnits>;
}

export enum GetVaultMarketCreditResponseKindEnum {
  Loan = 'loan',
  Advance = 'advance'
}

export function GetVaultMarketCreditResponseFromJSON(json: any): GetVaultMarketCreditResponse {
  return GetVaultMarketCreditResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreditResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'events': ((json['events'] as Array<any>).map(GetVaultMarketCreditResponseEventsFromJSON)),
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'closeReason': !exists(json, 'closeReason') ? undefined : json['closeReason'],
    'principalCents': json['principalCents'],
    'outstandingCents': json['outstandingCents'],
    'interestAccruedCents': json['interestAccruedCents'],
    'interestPaidCents': json['interestPaidCents'],
    'owedCents': json['owedCents'],
    'aprBps': !exists(json, 'aprBps') ? undefined : json['aprBps'],
    'poolAprBps': !exists(json, 'poolAprBps') ? undefined : json['poolAprBps'],
    'memberDiscountBps': json['memberDiscountBps'],
    'collateralCents': json['collateralCents'],
    'ltvBps': json['ltvBps'],
    'maxLtvBps': json['maxLtvBps'],
    'liquidationLtvBps': json['liquidationLtvBps'],
    'liquidationAtCents': !exists(json, 'liquidationAtCents') ? undefined : json['liquidationAtCents'],
    'calledAt': !exists(json, 'calledAt') ? undefined : json['calledAt'],
    'callReason': !exists(json, 'callReason') ? undefined : json['callReason'],
    'sellFromAt': !exists(json, 'sellFromAt') ? undefined : json['sellFromAt'],
    'interestFreeUntil': !exists(json, 'interestFreeUntil') ? undefined : json['interestFreeUntil'],
    'dueAt': !exists(json, 'dueAt') ? undefined : json['dueAt'],
    'shortfallCents': json['shortfallCents'],
    'writedownCents': json['writedownCents'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
    'createdAt': json['createdAt'],
    'units': ((json['units'] as Array<any>).map(GetVaultMarketCreditResponseUnitsFromJSON)),
  };
}

export function GetVaultMarketCreditResponseToJSON(value?: GetVaultMarketCreditResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'events': ((value.events as Array<any>).map(GetVaultMarketCreditResponseEventsToJSON)),
    'id': value.id,
    'kind': value.kind,
    'status': value.status,
    'closeReason': value.closeReason,
    'principalCents': value.principalCents,
    'outstandingCents': value.outstandingCents,
    'interestAccruedCents': value.interestAccruedCents,
    'interestPaidCents': value.interestPaidCents,
    'owedCents': value.owedCents,
    'aprBps': value.aprBps,
    'poolAprBps': value.poolAprBps,
    'memberDiscountBps': value.memberDiscountBps,
    'collateralCents': value.collateralCents,
    'ltvBps': value.ltvBps,
    'maxLtvBps': value.maxLtvBps,
    'liquidationLtvBps': value.liquidationLtvBps,
    'liquidationAtCents': value.liquidationAtCents,
    'calledAt': value.calledAt,
    'callReason': value.callReason,
    'sellFromAt': value.sellFromAt,
    'interestFreeUntil': value.interestFreeUntil,
    'dueAt': value.dueAt,
    'shortfallCents': value.shortfallCents,
    'writedownCents': value.writedownCents,
    'openedAt': value.openedAt,
    'closedAt': value.closedAt,
    'createdAt': value.createdAt,
    'units': ((value.units as Array<any>).map(GetVaultMarketCreditResponseUnitsToJSON)),
  };
}

