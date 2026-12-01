import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
  equityCents?: number | null;
  requirementCents?: number | null;
  excessCents?: number | null;
  floorCents?: number | null;
  grossCents?: number | null;
  state?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentStateEnum;
  calledAt?: string | null;
  callDeadline?: string | null;
  positionsToAuction: Array<string>;
  breakdown?: { [key: string]: any; } | null;
  computedAt?: string | null;
  stale: boolean;
  equityBasis?: string | null;
}

export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentStateEnum {
  Healthy = 'healthy',
  Call = 'call',
  BuyIn = 'buy_in'
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
  return CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'equityCents': !exists(json, 'equityCents') ? undefined : json['equityCents'],
    'requirementCents': !exists(json, 'requirementCents') ? undefined : json['requirementCents'],
    'excessCents': !exists(json, 'excessCents') ? undefined : json['excessCents'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'grossCents': !exists(json, 'grossCents') ? undefined : json['grossCents'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'calledAt': !exists(json, 'calledAt') ? undefined : json['calledAt'],
    'callDeadline': !exists(json, 'callDeadline') ? undefined : json['callDeadline'],
    'positionsToAuction': json['positionsToAuction'],
    'breakdown': !exists(json, 'breakdown') ? undefined : json['breakdown'],
    'computedAt': !exists(json, 'computedAt') ? undefined : json['computedAt'],
    'stale': json['stale'],
    'equityBasis': !exists(json, 'equityBasis') ? undefined : json['equityBasis'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrentToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfCurrent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'equityCents': value.equityCents,
    'requirementCents': value.requirementCents,
    'excessCents': value.excessCents,
    'floorCents': value.floorCents,
    'grossCents': value.grossCents,
    'state': value.state,
    'calledAt': value.calledAt,
    'callDeadline': value.callDeadline,
    'positionsToAuction': value.positionsToAuction,
    'breakdown': value.breakdown,
    'computedAt': value.computedAt,
    'stale': value.stale,
    'equityBasis': value.equityBasis,
  };
}

