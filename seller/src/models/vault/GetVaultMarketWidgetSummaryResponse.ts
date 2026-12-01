import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWidgetSummaryResponseLinks,
  GetVaultMarketWidgetSummaryResponseLinksFromJSON,
  GetVaultMarketWidgetSummaryResponseLinksFromJSONTyped,
  GetVaultMarketWidgetSummaryResponseLinksToJSON,
} from './GetVaultMarketWidgetSummaryResponseLinks.ts';
import {
  GetVaultMarketWidgetSummaryResponseMovers,
  GetVaultMarketWidgetSummaryResponseMoversFromJSON,
  GetVaultMarketWidgetSummaryResponseMoversFromJSONTyped,
  GetVaultMarketWidgetSummaryResponseMoversToJSON,
} from './GetVaultMarketWidgetSummaryResponseMovers.ts';
import {
  GetVaultMarketWidgetSummaryResponsePortfolio,
  GetVaultMarketWidgetSummaryResponsePortfolioFromJSON,
  GetVaultMarketWidgetSummaryResponsePortfolioFromJSONTyped,
  GetVaultMarketWidgetSummaryResponsePortfolioToJSON,
} from './GetVaultMarketWidgetSummaryResponsePortfolio.ts';
import {
  GetVaultMarketWidgetSummaryResponseWatch,
  GetVaultMarketWidgetSummaryResponseWatchFromJSON,
  GetVaultMarketWidgetSummaryResponseWatchFromJSONTyped,
  GetVaultMarketWidgetSummaryResponseWatchToJSON,
} from './GetVaultMarketWidgetSummaryResponseWatch.ts';

export interface GetVaultMarketWidgetSummaryResponse {
  asOf: string;
  portfolio: GetVaultMarketWidgetSummaryResponsePortfolio;
  movers: GetVaultMarketWidgetSummaryResponseMovers;
  watch?: GetVaultMarketWidgetSummaryResponseWatch | null;
  /**
   * How many keys are on the watchlist (the app offers a picker when there are any).
   */
  watchCount: number;
  refreshAfterSeconds: number;
  source: string;
  links: GetVaultMarketWidgetSummaryResponseLinks;
}

export function GetVaultMarketWidgetSummaryResponseFromJSON(json: any): GetVaultMarketWidgetSummaryResponse {
  return GetVaultMarketWidgetSummaryResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWidgetSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWidgetSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'asOf': json['asOf'],
    'portfolio': GetVaultMarketWidgetSummaryResponsePortfolioFromJSON(json['portfolio']),
    'movers': GetVaultMarketWidgetSummaryResponseMoversFromJSON(json['movers']),
    'watch': !exists(json, 'watch') ? undefined : GetVaultMarketWidgetSummaryResponseWatchFromJSON(json['watch']),
    'watchCount': json['watchCount'],
    'refreshAfterSeconds': json['refreshAfterSeconds'],
    'source': json['source'],
    'links': GetVaultMarketWidgetSummaryResponseLinksFromJSON(json['links']),
  };
}

export function GetVaultMarketWidgetSummaryResponseToJSON(value?: GetVaultMarketWidgetSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'asOf': value.asOf,
    'portfolio': GetVaultMarketWidgetSummaryResponsePortfolioToJSON(value.portfolio),
    'movers': GetVaultMarketWidgetSummaryResponseMoversToJSON(value.movers),
    'watch': GetVaultMarketWidgetSummaryResponseWatchToJSON(value.watch),
    'watchCount': value.watchCount,
    'refreshAfterSeconds': value.refreshAfterSeconds,
    'source': value.source,
    'links': GetVaultMarketWidgetSummaryResponseLinksToJSON(value.links),
  };
}

