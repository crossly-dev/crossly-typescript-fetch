import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareResponseRules {
  /**
   * One share is about this much at the mark.
   */
  targetSharePriceCents: number;
  minShares: number;
  maxShares: number;
  /**
   * The unit's mark must be at least this ($1,000).
   */
  minMarkCents: number;
  /**
   * The originator may keep 0% to 50% of the shares.
   */
  maxRetainedBps: number;
  /**
   * The originator pays this share of the gross raise at closing.
   */
  originationFeeBps: number;
  /**
   * Share book fees, per side: maker 0, taker 100 bps, plus the broker-dealer's pass-through.
   */
  makerFeeBps: number;
  takerFeeBps: number;
  /**
   * Crossly keeps at least this share of a fill's notional before referral and creator shares (the headroom rule).
   */
  feeFloorBps: number;
  /**
   * No secondary trading for this long after the offering closes.
   */
  lockupDays: number;
  /**
   * A buyout bid is at least the mark x 1.10.
   */
  buyoutPremiumBps: number;
  /**
   * A buyout vote runs this long; with no majority against by then it is accepted.
   */
  buyoutVoteDays: number;
  /**
   * A reserve-sale bidder has this long to fund the whole-unit price through the broker-dealer.
   */
  reserveFundingHours: number;
  /**
   * The reserve set at offering: at least the offering valuation x 1.10, by default x 1.25.
   */
  reserveMinBps: number;
  reserveDefaultBps: number;
  /**
   * Offering window.
   */
  offeringMinDays: number;
  offeringMaxDays: number;
  offeringDefaultDays: number;
  /**
   * Orders.
   */
  maxOrderShares: number;
  maxLimitCents: number;
  gtdMaxDays: number;
  /**
   * A market order is an IOC limited to this band around the reference price.
   */
  marketBandBps: number;
  /**
   * The smallest dollar-amount buy.
   */
  minDollarBuyCents: number;
  /**
   * Insurance accrues at this rate a year on the insured value unless VAULT_SHARES_INSURANCE_BPS_YEAR says otherwise.
   */
  insuranceBpsYearDefault: number;
  /**
   * Practice accounts start with this much play money.
   */
  paperStartingCents: number;
}

export function GetVaultMarketShareResponseRulesFromJSON(json: any): GetVaultMarketShareResponseRules {
  return GetVaultMarketShareResponseRulesFromJSONTyped(json, false);
}

export function GetVaultMarketShareResponseRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareResponseRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'targetSharePriceCents': json['targetSharePriceCents'],
    'minShares': json['minShares'],
    'maxShares': json['maxShares'],
    'minMarkCents': json['minMarkCents'],
    'maxRetainedBps': json['maxRetainedBps'],
    'originationFeeBps': json['originationFeeBps'],
    'makerFeeBps': json['makerFeeBps'],
    'takerFeeBps': json['takerFeeBps'],
    'feeFloorBps': json['feeFloorBps'],
    'lockupDays': json['lockupDays'],
    'buyoutPremiumBps': json['buyoutPremiumBps'],
    'buyoutVoteDays': json['buyoutVoteDays'],
    'reserveFundingHours': json['reserveFundingHours'],
    'reserveMinBps': json['reserveMinBps'],
    'reserveDefaultBps': json['reserveDefaultBps'],
    'offeringMinDays': json['offeringMinDays'],
    'offeringMaxDays': json['offeringMaxDays'],
    'offeringDefaultDays': json['offeringDefaultDays'],
    'maxOrderShares': json['maxOrderShares'],
    'maxLimitCents': json['maxLimitCents'],
    'gtdMaxDays': json['gtdMaxDays'],
    'marketBandBps': json['marketBandBps'],
    'minDollarBuyCents': json['minDollarBuyCents'],
    'insuranceBpsYearDefault': json['insuranceBpsYearDefault'],
    'paperStartingCents': json['paperStartingCents'],
  };
}

export function GetVaultMarketShareResponseRulesToJSON(value?: GetVaultMarketShareResponseRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'targetSharePriceCents': value.targetSharePriceCents,
    'minShares': value.minShares,
    'maxShares': value.maxShares,
    'minMarkCents': value.minMarkCents,
    'maxRetainedBps': value.maxRetainedBps,
    'originationFeeBps': value.originationFeeBps,
    'makerFeeBps': value.makerFeeBps,
    'takerFeeBps': value.takerFeeBps,
    'feeFloorBps': value.feeFloorBps,
    'lockupDays': value.lockupDays,
    'buyoutPremiumBps': value.buyoutPremiumBps,
    'buyoutVoteDays': value.buyoutVoteDays,
    'reserveFundingHours': value.reserveFundingHours,
    'reserveMinBps': value.reserveMinBps,
    'reserveDefaultBps': value.reserveDefaultBps,
    'offeringMinDays': value.offeringMinDays,
    'offeringMaxDays': value.offeringMaxDays,
    'offeringDefaultDays': value.offeringDefaultDays,
    'maxOrderShares': value.maxOrderShares,
    'maxLimitCents': value.maxLimitCents,
    'gtdMaxDays': value.gtdMaxDays,
    'marketBandBps': value.marketBandBps,
    'minDollarBuyCents': value.minDollarBuyCents,
    'insuranceBpsYearDefault': value.insuranceBpsYearDefault,
    'paperStartingCents': value.paperStartingCents,
  };
}

