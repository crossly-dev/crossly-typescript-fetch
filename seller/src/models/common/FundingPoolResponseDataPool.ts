import { exists, mapValues } from '../../runtime.ts';
export interface FundingPoolResponseDataPool {
  live: boolean;
  /**
   * Why it is not live; null when live.
   */
  reason?: FundingPoolResponseDataPoolReasonEnum;
  /**
   * What can be lent right now (cents at the 24h floor rate, net of the reserve and the utilisation cap).
   */
  capacityCents: number;
  /**
   * The most one line can be sized to (cents).
   */
  lineCapCents: number;
  /**
   * Pool value: the drawable tokens at the floor rate (cents).
   */
  poolValueCents: number;
  /**
   * Principal out on every line (cents, the engine's own ledger).
   */
  outstandingCents: number;
  /**
   * outstanding / (outstanding + pool value), bps.
   */
  utilisationBps: number;
  reserveRatioBps: number;
  maxUtilisationBps: number;
  /**
   * Provision against default on what is outstanding (cents, shown, never lent).
   */
  defaultReserveCents: number;
  /**
   * Where the money comes from, in words.
   */
  sourceLabel: string;
  /**
   * Staker deposits accepted (live AND an operator enabled staker shares).
   */
  stakingOpen: boolean;
  /**
   * The drawable base units, as a decimal string (bigint over JSON).
   */
  drawableBaseUnits: string;
  /**
   * Staked base units held by the pool, as a decimal string.
   */
  stakedBaseUnits: string;
  /**
   * Uses the pool allows platform-wide (null = all).
   */
  allowedUses?: Array<string> | null;
  /**
   * Suppliers the pool allows (null = any that accepts funding).
   */
  supplierAllowlist?: Array<string> | null;
  /**
   * The rate used (cents per whole token, the 24h floor); null without one.
   */
  centsPerToken?: number | null;
  asOf: string;
}

export enum FundingPoolResponseDataPoolReasonEnum {
  Mint = 'no_mint',
  Pool = 'no_pool',
  Price = 'no_price',
  Capacity = 'no_capacity'
}

export function FundingPoolResponseDataPoolFromJSON(json: any): FundingPoolResponseDataPool {
  return FundingPoolResponseDataPoolFromJSONTyped(json, false);
}

export function FundingPoolResponseDataPoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataPool {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'capacityCents': json['capacityCents'],
    'lineCapCents': json['lineCapCents'],
    'poolValueCents': json['poolValueCents'],
    'outstandingCents': json['outstandingCents'],
    'utilisationBps': json['utilisationBps'],
    'reserveRatioBps': json['reserveRatioBps'],
    'maxUtilisationBps': json['maxUtilisationBps'],
    'defaultReserveCents': json['defaultReserveCents'],
    'sourceLabel': json['sourceLabel'],
    'stakingOpen': json['stakingOpen'],
    'drawableBaseUnits': json['drawableBaseUnits'],
    'stakedBaseUnits': json['stakedBaseUnits'],
    'allowedUses': !exists(json, 'allowedUses') ? undefined : json['allowedUses'],
    'supplierAllowlist': !exists(json, 'supplierAllowlist') ? undefined : json['supplierAllowlist'],
    'centsPerToken': !exists(json, 'centsPerToken') ? undefined : json['centsPerToken'],
    'asOf': json['asOf'],
  };
}

export function FundingPoolResponseDataPoolToJSON(value?: FundingPoolResponseDataPool | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'reason': value.reason,
    'capacityCents': value.capacityCents,
    'lineCapCents': value.lineCapCents,
    'poolValueCents': value.poolValueCents,
    'outstandingCents': value.outstandingCents,
    'utilisationBps': value.utilisationBps,
    'reserveRatioBps': value.reserveRatioBps,
    'maxUtilisationBps': value.maxUtilisationBps,
    'defaultReserveCents': value.defaultReserveCents,
    'sourceLabel': value.sourceLabel,
    'stakingOpen': value.stakingOpen,
    'drawableBaseUnits': value.drawableBaseUnits,
    'stakedBaseUnits': value.stakedBaseUnits,
    'allowedUses': value.allowedUses,
    'supplierAllowlist': value.supplierAllowlist,
    'centsPerToken': value.centsPerToken,
    'asOf': value.asOf,
  };
}

