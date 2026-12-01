import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount.ts';
import {
  GetVaultMarketStatementByMonthResponseOneOf1Fees,
  GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSON,
  GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSONTyped,
  GetVaultMarketStatementByMonthResponseOneOf1FeesToJSON,
} from './GetVaultMarketStatementByMonthResponseOneOf1Fees.ts';
import {
  GetVaultMarketStatementByMonthResponseOneOf1Holdings,
  GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSON,
  GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSONTyped,
  GetVaultMarketStatementByMonthResponseOneOf1HoldingsToJSON,
} from './GetVaultMarketStatementByMonthResponseOneOf1Holdings.ts';
import {
  GetVaultMarketStatementByMonthResponseOneOf1Summary,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSON,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSONTyped,
  GetVaultMarketStatementByMonthResponseOneOf1SummaryToJSON,
} from './GetVaultMarketStatementByMonthResponseOneOf1Summary.ts';
import {
  ListVaultMarketConfirmationsItem,
  ListVaultMarketConfirmationsItemFromJSON,
  ListVaultMarketConfirmationsItemFromJSONTyped,
  ListVaultMarketConfirmationsItemToJSON,
} from './ListVaultMarketConfirmationsItem.ts';

export interface GetVaultMarketStatementByMonthResponse {
  frozen: boolean;
  hash: any | null;
  generatedAt: string;
  account?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount;
  month?: string;
  from?: string;
  to?: string;
  holdingsAsOf?: string;
  provisional?: boolean;
  summary?: GetVaultMarketStatementByMonthResponseOneOf1Summary;
  holdings?: Array<GetVaultMarketStatementByMonthResponseOneOf1Holdings>;
  loansOut?: Array<{ [key: string]: any; }>;
  positions?: Array<{ [key: string]: any; }>;
  pledges?: Array<{ [key: string]: any; }>;
  activity?: Array<ListVaultMarketConfirmationsItem>;
  fees?: GetVaultMarketStatementByMonthResponseOneOf1Fees;
  cash?: any | null;
  notes?: Array<string>;
}

export function GetVaultMarketStatementByMonthResponseFromJSON(json: any): GetVaultMarketStatementByMonthResponse {
  return GetVaultMarketStatementByMonthResponseFromJSONTyped(json, false);
}

export function GetVaultMarketStatementByMonthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketStatementByMonthResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'frozen': json['frozen'],
    'hash': json['hash'],
    'generatedAt': json['generatedAt'],
    'account': !exists(json, 'account') ? undefined : CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json['account']),
    'month': !exists(json, 'month') ? undefined : json['month'],
    'from': !exists(json, 'from') ? undefined : json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    'holdingsAsOf': !exists(json, 'holdingsAsOf') ? undefined : json['holdingsAsOf'],
    'provisional': !exists(json, 'provisional') ? undefined : json['provisional'],
    'summary': !exists(json, 'summary') ? undefined : GetVaultMarketStatementByMonthResponseOneOf1SummaryFromJSON(json['summary']),
    'holdings': !exists(json, 'holdings') ? undefined : ((json['holdings'] as Array<any>).map(GetVaultMarketStatementByMonthResponseOneOf1HoldingsFromJSON)),
    'loansOut': !exists(json, 'loansOut') ? undefined : json['loansOut'],
    'positions': !exists(json, 'positions') ? undefined : json['positions'],
    'pledges': !exists(json, 'pledges') ? undefined : json['pledges'],
    'activity': !exists(json, 'activity') ? undefined : ((json['activity'] as Array<any>).map(ListVaultMarketConfirmationsItemFromJSON)),
    'fees': !exists(json, 'fees') ? undefined : GetVaultMarketStatementByMonthResponseOneOf1FeesFromJSON(json['fees']),
    'cash': !exists(json, 'cash') ? undefined : json['cash'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function GetVaultMarketStatementByMonthResponseToJSON(value?: GetVaultMarketStatementByMonthResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'frozen': value.frozen,
    'hash': value.hash,
    'generatedAt': value.generatedAt,
    'account': CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value.account),
    'month': value.month,
    'from': value.from,
    'to': value.to,
    'holdingsAsOf': value.holdingsAsOf,
    'provisional': value.provisional,
    'summary': GetVaultMarketStatementByMonthResponseOneOf1SummaryToJSON(value.summary),
    'holdings': value.holdings === undefined ? undefined : ((value.holdings as Array<any>).map(GetVaultMarketStatementByMonthResponseOneOf1HoldingsToJSON)),
    'loansOut': value.loansOut,
    'positions': value.positions,
    'pledges': value.pledges,
    'activity': value.activity === undefined ? undefined : ((value.activity as Array<any>).map(ListVaultMarketConfirmationsItemToJSON)),
    'fees': GetVaultMarketStatementByMonthResponseOneOf1FeesToJSON(value.fees),
    'cash': value.cash,
    'notes': value.notes,
  };
}

