import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePayoutPayoutResponseDataPayout,
  CreatePayoutPayoutResponseDataPayoutFromJSON,
  CreatePayoutPayoutResponseDataPayoutFromJSONTyped,
  CreatePayoutPayoutResponseDataPayoutToJSON,
} from './CreatePayoutPayoutResponseDataPayout.ts';
import {
  GetPayoutWalletResponseDataOneOf1Balance,
  GetPayoutWalletResponseDataOneOf1BalanceFromJSON,
  GetPayoutWalletResponseDataOneOf1BalanceFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1BalanceToJSON,
} from './GetPayoutWalletResponseDataOneOf1Balance.ts';
import {
  GetPayoutWalletResponseDataOneOf1Instant,
  GetPayoutWalletResponseDataOneOf1InstantFromJSON,
  GetPayoutWalletResponseDataOneOf1InstantFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1InstantToJSON,
} from './GetPayoutWalletResponseDataOneOf1Instant.ts';
import {
  GetPayoutWalletResponseDataOneOf1Methods,
  GetPayoutWalletResponseDataOneOf1MethodsFromJSON,
  GetPayoutWalletResponseDataOneOf1MethodsFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1MethodsToJSON,
} from './GetPayoutWalletResponseDataOneOf1Methods.ts';
import {
  GetPayoutWalletResponseDataOneOf1NextPayout,
  GetPayoutWalletResponseDataOneOf1NextPayoutFromJSON,
  GetPayoutWalletResponseDataOneOf1NextPayoutFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1NextPayoutToJSON,
} from './GetPayoutWalletResponseDataOneOf1NextPayout.ts';
import {
  GetPayoutWalletResponseDataOneOf1Schedule,
  GetPayoutWalletResponseDataOneOf1ScheduleFromJSON,
  GetPayoutWalletResponseDataOneOf1ScheduleFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1ScheduleToJSON,
} from './GetPayoutWalletResponseDataOneOf1Schedule.ts';
import {
  GetPayoutWalletResponseDataOneOf1Status,
  GetPayoutWalletResponseDataOneOf1StatusFromJSON,
  GetPayoutWalletResponseDataOneOf1StatusFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1StatusToJSON,
} from './GetPayoutWalletResponseDataOneOf1Status.ts';
import {
  GetPayoutWalletResponseDataOneOf1Transactions,
  GetPayoutWalletResponseDataOneOf1TransactionsFromJSON,
  GetPayoutWalletResponseDataOneOf1TransactionsFromJSONTyped,
  GetPayoutWalletResponseDataOneOf1TransactionsToJSON,
} from './GetPayoutWalletResponseDataOneOf1Transactions.ts';

export interface GetPayoutWalletResponseData {
  connected: boolean;
  defaultCountry?: string;
  accountSource: GetPayoutWalletResponseDataAccountSourceEnum;
  accountId?: string;
  status?: GetPayoutWalletResponseDataOneOf1Status;
  message?: string | null;
  balance?: GetPayoutWalletResponseDataOneOf1Balance;
  schedule?: GetPayoutWalletResponseDataOneOf1Schedule;
  nextPayout?: GetPayoutWalletResponseDataOneOf1NextPayout | null;
  instant?: GetPayoutWalletResponseDataOneOf1Instant;
  methods?: Array<GetPayoutWalletResponseDataOneOf1Methods>;
  payouts?: Array<CreatePayoutPayoutResponseDataPayout>;
  transactions?: Array<GetPayoutWalletResponseDataOneOf1Transactions>;
}

export enum GetPayoutWalletResponseDataAccountSourceEnum {
  Store = 'store',
  Owner = 'owner'
}

export function GetPayoutWalletResponseDataFromJSON(json: any): GetPayoutWalletResponseData {
  return GetPayoutWalletResponseDataFromJSONTyped(json, false);
}

export function GetPayoutWalletResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'connected': json['connected'],
    'defaultCountry': !exists(json, 'defaultCountry') ? undefined : json['defaultCountry'],
    'accountSource': json['accountSource'],
    'accountId': !exists(json, 'accountId') ? undefined : json['accountId'],
    'status': !exists(json, 'status') ? undefined : GetPayoutWalletResponseDataOneOf1StatusFromJSON(json['status']),
    'message': !exists(json, 'message') ? undefined : json['message'],
    'balance': !exists(json, 'balance') ? undefined : GetPayoutWalletResponseDataOneOf1BalanceFromJSON(json['balance']),
    'schedule': !exists(json, 'schedule') ? undefined : GetPayoutWalletResponseDataOneOf1ScheduleFromJSON(json['schedule']),
    'nextPayout': !exists(json, 'nextPayout') ? undefined : GetPayoutWalletResponseDataOneOf1NextPayoutFromJSON(json['nextPayout']),
    'instant': !exists(json, 'instant') ? undefined : GetPayoutWalletResponseDataOneOf1InstantFromJSON(json['instant']),
    'methods': !exists(json, 'methods') ? undefined : ((json['methods'] as Array<any>).map(GetPayoutWalletResponseDataOneOf1MethodsFromJSON)),
    'payouts': !exists(json, 'payouts') ? undefined : ((json['payouts'] as Array<any>).map(CreatePayoutPayoutResponseDataPayoutFromJSON)),
    'transactions': !exists(json, 'transactions') ? undefined : ((json['transactions'] as Array<any>).map(GetPayoutWalletResponseDataOneOf1TransactionsFromJSON)),
  };
}

export function GetPayoutWalletResponseDataToJSON(value?: GetPayoutWalletResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'connected': value.connected,
    'defaultCountry': value.defaultCountry,
    'accountSource': value.accountSource,
    'accountId': value.accountId,
    'status': GetPayoutWalletResponseDataOneOf1StatusToJSON(value.status),
    'message': value.message,
    'balance': GetPayoutWalletResponseDataOneOf1BalanceToJSON(value.balance),
    'schedule': GetPayoutWalletResponseDataOneOf1ScheduleToJSON(value.schedule),
    'nextPayout': GetPayoutWalletResponseDataOneOf1NextPayoutToJSON(value.nextPayout),
    'instant': GetPayoutWalletResponseDataOneOf1InstantToJSON(value.instant),
    'methods': value.methods === undefined ? undefined : ((value.methods as Array<any>).map(GetPayoutWalletResponseDataOneOf1MethodsToJSON)),
    'payouts': value.payouts === undefined ? undefined : ((value.payouts as Array<any>).map(CreatePayoutPayoutResponseDataPayoutToJSON)),
    'transactions': value.transactions === undefined ? undefined : ((value.transactions as Array<any>).map(GetPayoutWalletResponseDataOneOf1TransactionsToJSON)),
  };
}

