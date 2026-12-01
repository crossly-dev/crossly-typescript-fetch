import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer,
  CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSON,
  CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSONTyped,
  CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerToJSON,
} from './CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer.ts';

export interface CreateVaultMarketOptionCoveredCallResponseOneOf1Fills {
  fillId: string;
  contractId: string;
  venue: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsVenueEnum;
  priceCents: number;
  qtyMilli: number;
  premiumCents: number;
  /**
   * The side a liquidation or ADL forced (its instruction is opt_liquidate).
   */
  forcedSide?: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsForcedSideEnum;
  buyer: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer;
  seller: CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyer;
}

export enum CreateVaultMarketOptionCoveredCallResponseOneOf1FillsVenueEnum {
  Self = 'self',
  Partner = 'partner'
}/**
*/
export enum CreateVaultMarketOptionCoveredCallResponseOneOf1FillsForcedSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSON(json: any): CreateVaultMarketOptionCoveredCallResponseOneOf1Fills {
  return CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionCoveredCallResponseOneOf1Fills {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fillId': json['fillId'],
    'contractId': json['contractId'],
    'venue': json['venue'],
    'priceCents': json['priceCents'],
    'qtyMilli': json['qtyMilli'],
    'premiumCents': json['premiumCents'],
    'forcedSide': !exists(json, 'forcedSide') ? undefined : json['forcedSide'],
    'buyer': CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSON(json['buyer']),
    'seller': CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerFromJSON(json['seller']),
  };
}

export function CreateVaultMarketOptionCoveredCallResponseOneOf1FillsToJSON(value?: CreateVaultMarketOptionCoveredCallResponseOneOf1Fills | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fillId': value.fillId,
    'contractId': value.contractId,
    'venue': value.venue,
    'priceCents': value.priceCents,
    'qtyMilli': value.qtyMilli,
    'premiumCents': value.premiumCents,
    'forcedSide': value.forcedSide,
    'buyer': CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerToJSON(value.buyer),
    'seller': CreateVaultMarketOptionCoveredCallResponseOneOf1FillsBuyerToJSON(value.seller),
  };
}

