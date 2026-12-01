import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexFeedFundingResponseLevelLastClose,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSONTyped,
  GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON,
} from './GetVaultMarketIndexFeedFundingResponseLevelLastClose.ts';
import {
  GetVaultMarketIndexFeedResponseSettlementTwap,
  GetVaultMarketIndexFeedResponseSettlementTwapFromJSON,
  GetVaultMarketIndexFeedResponseSettlementTwapFromJSONTyped,
  GetVaultMarketIndexFeedResponseSettlementTwapToJSON,
} from './GetVaultMarketIndexFeedResponseSettlementTwap.ts';

export interface GetVaultMarketIndexFeedResponseSettlement {
  twap?: GetVaultMarketIndexFeedResponseSettlementTwap | null;
  lastSettlementClose?: GetVaultMarketIndexFeedFundingResponseLevelLastClose | null;
}

export function GetVaultMarketIndexFeedResponseSettlementFromJSON(json: any): GetVaultMarketIndexFeedResponseSettlement {
  return GetVaultMarketIndexFeedResponseSettlementFromJSONTyped(json, false);
}

export function GetVaultMarketIndexFeedResponseSettlementFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponseSettlement {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'twap': !exists(json, 'twap') ? undefined : GetVaultMarketIndexFeedResponseSettlementTwapFromJSON(json['twap']),
    'lastSettlementClose': !exists(json, 'lastSettlementClose') ? undefined : GetVaultMarketIndexFeedFundingResponseLevelLastCloseFromJSON(json['lastSettlementClose']),
  };
}

export function GetVaultMarketIndexFeedResponseSettlementToJSON(value?: GetVaultMarketIndexFeedResponseSettlement | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'twap': GetVaultMarketIndexFeedResponseSettlementTwapToJSON(value.twap),
    'lastSettlementClose': GetVaultMarketIndexFeedFundingResponseLevelLastCloseToJSON(value.lastSettlementClose),
  };
}

