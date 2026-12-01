import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketResponseTier {
  tier: GetVaultMarketMarketResponseTierTierEnum;
  /**
   * Short collateral to open, over the mark (proceeds included).
   */
  shortInitialBps: number;
  shortMaintenanceBps: number;
  /**
   * A leveraged long's maintenance equity share.
   */
  longMaintenanceEquityBps: number;
  /**
   * The most leverage this key allows (x100).
   */
  maxLeverageX100: number;
  /**
   * Whether units may be lent / leverage used at all.
   */
  tradable: boolean;
  trades30d: number;
  vaultUnits: number;
  counterparties30d: number;
  liquidityTier?: GetVaultMarketMarketResponseTierLiquidityTierEnum;
  shortable: boolean;
  leverable: boolean;
}

export enum GetVaultMarketMarketResponseTierTierEnum {
  Closed = 'closed',
  Standard = 'standard',
  Deep = 'deep',
  Thin = 'thin'
}/**
*/
export enum GetVaultMarketMarketResponseTierLiquidityTierEnum {
  C = 'C',
  A = 'A',
  B = 'B',
  D = 'D'
}

export function GetVaultMarketMarketResponseTierFromJSON(json: any): GetVaultMarketMarketResponseTier {
  return GetVaultMarketMarketResponseTierFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseTierFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseTier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': json['tier'],
    'shortInitialBps': json['shortInitialBps'],
    'shortMaintenanceBps': json['shortMaintenanceBps'],
    'longMaintenanceEquityBps': json['longMaintenanceEquityBps'],
    'maxLeverageX100': json['maxLeverageX100'],
    'tradable': json['tradable'],
    'trades30d': json['trades30d'],
    'vaultUnits': json['vaultUnits'],
    'counterparties30d': json['counterparties30d'],
    'liquidityTier': !exists(json, 'liquidityTier') ? undefined : json['liquidityTier'],
    'shortable': json['shortable'],
    'leverable': json['leverable'],
  };
}

export function GetVaultMarketMarketResponseTierToJSON(value?: GetVaultMarketMarketResponseTier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'shortInitialBps': value.shortInitialBps,
    'shortMaintenanceBps': value.shortMaintenanceBps,
    'longMaintenanceEquityBps': value.longMaintenanceEquityBps,
    'maxLeverageX100': value.maxLeverageX100,
    'tradable': value.tradable,
    'trades30d': value.trades30d,
    'vaultUnits': value.vaultUnits,
    'counterparties30d': value.counterparties30d,
    'liquidityTier': value.liquidityTier,
    'shortable': value.shortable,
    'leverable': value.leverable,
  };
}

