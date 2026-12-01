import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3PortfolioResponseHoldings,
  GetWeb3PortfolioResponseHoldingsFromJSON,
  GetWeb3PortfolioResponseHoldingsFromJSONTyped,
  GetWeb3PortfolioResponseHoldingsToJSON,
} from './GetWeb3PortfolioResponseHoldings.ts';
import {
  GetWeb3PortfolioResponseRealized,
  GetWeb3PortfolioResponseRealizedFromJSON,
  GetWeb3PortfolioResponseRealizedFromJSONTyped,
  GetWeb3PortfolioResponseRealizedToJSON,
} from './GetWeb3PortfolioResponseRealized.ts';
import {
  GetWeb3PortfolioResponseTotals,
  GetWeb3PortfolioResponseTotalsFromJSON,
  GetWeb3PortfolioResponseTotalsFromJSONTyped,
  GetWeb3PortfolioResponseTotalsToJSON,
} from './GetWeb3PortfolioResponseTotals.ts';

export interface GetWeb3PortfolioResponse {
  totals: GetWeb3PortfolioResponseTotals;
  holdings: Array<GetWeb3PortfolioResponseHoldings>;
  realized: Array<GetWeb3PortfolioResponseRealized>;
}

export function GetWeb3PortfolioResponseFromJSON(json: any): GetWeb3PortfolioResponse {
  return GetWeb3PortfolioResponseFromJSONTyped(json, false);
}

export function GetWeb3PortfolioResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'totals': GetWeb3PortfolioResponseTotalsFromJSON(json['totals']),
    'holdings': ((json['holdings'] as Array<any>).map(GetWeb3PortfolioResponseHoldingsFromJSON)),
    'realized': ((json['realized'] as Array<any>).map(GetWeb3PortfolioResponseRealizedFromJSON)),
  };
}

export function GetWeb3PortfolioResponseToJSON(value?: GetWeb3PortfolioResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'totals': GetWeb3PortfolioResponseTotalsToJSON(value.totals),
    'holdings': ((value.holdings as Array<any>).map(GetWeb3PortfolioResponseHoldingsToJSON)),
    'realized': ((value.realized as Array<any>).map(GetWeb3PortfolioResponseRealizedToJSON)),
  };
}

