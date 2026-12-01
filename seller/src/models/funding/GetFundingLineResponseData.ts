import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingLineResponseDataLateRules,
  GetFundingLineResponseDataLateRulesFromJSON,
  GetFundingLineResponseDataLateRulesFromJSONTyped,
  GetFundingLineResponseDataLateRulesToJSON,
} from './GetFundingLineResponseDataLateRules.ts';
import {
  GetFundingLineResponseDataLine,
  GetFundingLineResponseDataLineFromJSON,
  GetFundingLineResponseDataLineFromJSONTyped,
  GetFundingLineResponseDataLineToJSON,
} from './GetFundingLineResponseDataLine.ts';
import {
  GetFundingLineResponseDataNextDue,
  GetFundingLineResponseDataNextDueFromJSON,
  GetFundingLineResponseDataNextDueFromJSONTyped,
  GetFundingLineResponseDataNextDueToJSON,
} from './GetFundingLineResponseDataNextDue.ts';
import {
  GetFundingLineResponseDataOverdue,
  GetFundingLineResponseDataOverdueFromJSON,
  GetFundingLineResponseDataOverdueFromJSONTyped,
  GetFundingLineResponseDataOverdueToJSON,
} from './GetFundingLineResponseDataOverdue.ts';
import {
  GetFundingLineResponseDataSchedule,
  GetFundingLineResponseDataScheduleFromJSON,
  GetFundingLineResponseDataScheduleFromJSONTyped,
  GetFundingLineResponseDataScheduleToJSON,
} from './GetFundingLineResponseDataSchedule.ts';

export interface GetFundingLineResponseData {
  merchantId: string;
  line?: GetFundingLineResponseDataLine | null;
  outstandingCents: number;
  principalOutstandingCents: number;
  interestOutstandingCents: number;
  /**
   * Interest accrued since the last posting, not yet on the ledger.
   */
  accruedInterestCents: number;
  /**
   * Outstanding + accrued: what paying off today costs.
   */
  payoffCents: number;
  utilizationBps: number;
  nextDue?: GetFundingLineResponseDataNextDue | null;
  overdue?: GetFundingLineResponseDataOverdue | null;
  schedule: Array<GetFundingLineResponseDataSchedule>;
  autorepayPct: number;
  lateRules: GetFundingLineResponseDataLateRules;
}

export function GetFundingLineResponseDataFromJSON(json: any): GetFundingLineResponseData {
  return GetFundingLineResponseDataFromJSONTyped(json, false);
}

export function GetFundingLineResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'merchantId': json['merchantId'],
    'line': !exists(json, 'line') ? undefined : GetFundingLineResponseDataLineFromJSON(json['line']),
    'outstandingCents': json['outstandingCents'],
    'principalOutstandingCents': json['principalOutstandingCents'],
    'interestOutstandingCents': json['interestOutstandingCents'],
    'accruedInterestCents': json['accruedInterestCents'],
    'payoffCents': json['payoffCents'],
    'utilizationBps': json['utilizationBps'],
    'nextDue': !exists(json, 'nextDue') ? undefined : GetFundingLineResponseDataNextDueFromJSON(json['nextDue']),
    'overdue': !exists(json, 'overdue') ? undefined : GetFundingLineResponseDataOverdueFromJSON(json['overdue']),
    'schedule': ((json['schedule'] as Array<any>).map(GetFundingLineResponseDataScheduleFromJSON)),
    'autorepayPct': json['autorepayPct'],
    'lateRules': GetFundingLineResponseDataLateRulesFromJSON(json['lateRules']),
  };
}

export function GetFundingLineResponseDataToJSON(value?: GetFundingLineResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'merchantId': value.merchantId,
    'line': GetFundingLineResponseDataLineToJSON(value.line),
    'outstandingCents': value.outstandingCents,
    'principalOutstandingCents': value.principalOutstandingCents,
    'interestOutstandingCents': value.interestOutstandingCents,
    'accruedInterestCents': value.accruedInterestCents,
    'payoffCents': value.payoffCents,
    'utilizationBps': value.utilizationBps,
    'nextDue': GetFundingLineResponseDataNextDueToJSON(value.nextDue),
    'overdue': GetFundingLineResponseDataOverdueToJSON(value.overdue),
    'schedule': ((value.schedule as Array<any>).map(GetFundingLineResponseDataScheduleToJSON)),
    'autorepayPct': value.autorepayPct,
    'lateRules': GetFundingLineResponseDataLateRulesToJSON(value.lateRules),
  };
}

