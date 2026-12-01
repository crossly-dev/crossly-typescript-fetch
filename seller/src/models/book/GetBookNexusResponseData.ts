import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceResponseDataInsights,
  GetAnalyticMarketplaceResponseDataInsightsFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsToJSON,
} from '../analytic/GetAnalyticMarketplaceResponseDataInsights.ts';
import {
  GetBookNexusResponseDataStates,
  GetBookNexusResponseDataStatesFromJSON,
  GetBookNexusResponseDataStatesFromJSONTyped,
  GetBookNexusResponseDataStatesToJSON,
} from './GetBookNexusResponseDataStates.ts';
import {
  GetBookNexusResponseDataWindows,
  GetBookNexusResponseDataWindowsFromJSON,
  GetBookNexusResponseDataWindowsFromJSONTyped,
  GetBookNexusResponseDataWindowsToJSON,
} from './GetBookNexusResponseDataWindows.ts';
import {
  SalesCentsTransactions,
  SalesCentsTransactionsFromJSON,
  SalesCentsTransactionsFromJSONTyped,
  SalesCentsTransactionsToJSON,
} from '../common/SalesCentsTransactions.ts';

export interface GetBookNexusResponseData {
  /**
   * Today in the books time zone.
   */
  asOf: string;
  thresholdsAsOf: string;
  approachingRatio: number;
  homeState?: string | null;
  windows: GetBookNexusResponseDataWindows;
  /**
   * Every state with a direct sale in the trailing 12 months, closest to (or furthest past) its threshold first.
   */
  states: Array<GetBookNexusResponseDataStates>;
  unknownState: SalesCentsTransactions;
  outsideUs: SalesCentsTransactions;
  facilitated: SalesCentsTransactions;
  insights: Array<GetAnalyticMarketplaceResponseDataInsights>;
}

export function GetBookNexusResponseDataFromJSON(json: any): GetBookNexusResponseData {
  return GetBookNexusResponseDataFromJSONTyped(json, false);
}

export function GetBookNexusResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'thresholdsAsOf': json['thresholdsAsOf'],
    'approachingRatio': json['approachingRatio'],
    'homeState': !exists(json, 'homeState') ? undefined : json['homeState'],
    'windows': GetBookNexusResponseDataWindowsFromJSON(json['windows']),
    'states': ((json['states'] as Array<any>).map(GetBookNexusResponseDataStatesFromJSON)),
    'unknownState': SalesCentsTransactionsFromJSON(json['unknownState']),
    'outsideUs': SalesCentsTransactionsFromJSON(json['outsideUs']),
    'facilitated': SalesCentsTransactionsFromJSON(json['facilitated']),
    'insights': ((json['insights'] as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsFromJSON)),
  };
}

export function GetBookNexusResponseDataToJSON(value?: GetBookNexusResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'thresholdsAsOf': value.thresholdsAsOf,
    'approachingRatio': value.approachingRatio,
    'homeState': value.homeState,
    'windows': GetBookNexusResponseDataWindowsToJSON(value.windows),
    'states': ((value.states as Array<any>).map(GetBookNexusResponseDataStatesToJSON)),
    'unknownState': SalesCentsTransactionsToJSON(value.unknownState),
    'outsideUs': SalesCentsTransactionsToJSON(value.outsideUs),
    'facilitated': SalesCentsTransactionsToJSON(value.facilitated),
    'insights': ((value.insights as Array<any>).map(GetAnalyticMarketplaceResponseDataInsightsToJSON)),
  };
}

