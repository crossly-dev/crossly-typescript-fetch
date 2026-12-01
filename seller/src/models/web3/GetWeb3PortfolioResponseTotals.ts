import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3PortfolioResponseTotals {
  valueUsd?: number | null;
  costUsd?: number | null;
  unrealizedUsd?: number | null;
  realizedUsd?: number | null;
  holdings: number;
  valued: number;
}

export function GetWeb3PortfolioResponseTotalsFromJSON(json: any): GetWeb3PortfolioResponseTotals {
  return GetWeb3PortfolioResponseTotalsFromJSONTyped(json, false);
}

export function GetWeb3PortfolioResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3PortfolioResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueUsd': !exists(json, 'valueUsd') ? undefined : json['valueUsd'],
    'costUsd': !exists(json, 'costUsd') ? undefined : json['costUsd'],
    'unrealizedUsd': !exists(json, 'unrealizedUsd') ? undefined : json['unrealizedUsd'],
    'realizedUsd': !exists(json, 'realizedUsd') ? undefined : json['realizedUsd'],
    'holdings': json['holdings'],
    'valued': json['valued'],
  };
}

export function GetWeb3PortfolioResponseTotalsToJSON(value?: GetWeb3PortfolioResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueUsd': value.valueUsd,
    'costUsd': value.costUsd,
    'unrealizedUsd': value.unrealizedUsd,
    'realizedUsd': value.realizedUsd,
    'holdings': value.holdings,
    'valued': value.valued,
  };
}

