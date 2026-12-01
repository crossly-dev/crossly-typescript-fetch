import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponseComboBook,
  CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponseComboBookToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponseComboBook.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponseGreeks,
  CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponseGreeksToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponseGreeks.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponseLegs,
  CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponseLegsToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponseLegs.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponseMargin,
  CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponseMarginToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponseMargin.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponsePayoff,
  CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponsePayoffToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponsePayoff.ts';
import {
  CreateVaultMarketOptionStrategyPreviewResponseUnderlying,
  CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSON,
  CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSONTyped,
  CreateVaultMarketOptionStrategyPreviewResponseUnderlyingToJSON,
} from './CreateVaultMarketOptionStrategyPreviewResponseUnderlying.ts';

export interface CreateVaultMarketOptionStrategyPreviewResponse {
  kind: CreateVaultMarketOptionStrategyPreviewResponseKindEnum;
  underlying: CreateVaultMarketOptionStrategyPreviewResponseUnderlying;
  quantity: number;
  legs: Array<CreateVaultMarketOptionStrategyPreviewResponseLegs>;
  /**
   * Per unit: + you pay (debit), - you receive (credit).
   */
  marketNetCents: number;
  netCents: number;
  totalCents: number;
  maxProfitCents?: number | null;
  maxLossCents?: number | null;
  breakevens: Array<number>;
  payoff: CreateVaultMarketOptionStrategyPreviewResponsePayoff;
  greeks: CreateVaultMarketOptionStrategyPreviewResponseGreeks;
  margin: CreateVaultMarketOptionStrategyPreviewResponseMargin;
  comboKey: string;
  canonicalSide: string;
  comboBook: CreateVaultMarketOptionStrategyPreviewResponseComboBook;
  venue: CreateVaultMarketOptionStrategyPreviewResponseVenueEnum;
  ivLabel: string;
}

export enum CreateVaultMarketOptionStrategyPreviewResponseKindEnum {
  Custom = 'custom',
  Vertical = 'vertical',
  Calendar = 'calendar',
  Diagonal = 'diagonal',
  Straddle = 'straddle',
  Strangle = 'strangle',
  Butterfly = 'butterfly',
  IronCondor = 'iron_condor',
  Collar = 'collar',
  Roll = 'roll'
}/**
*/
export enum CreateVaultMarketOptionStrategyPreviewResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function CreateVaultMarketOptionStrategyPreviewResponseFromJSON(json: any): CreateVaultMarketOptionStrategyPreviewResponse {
  return CreateVaultMarketOptionStrategyPreviewResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionStrategyPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionStrategyPreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'underlying': CreateVaultMarketOptionStrategyPreviewResponseUnderlyingFromJSON(json['underlying']),
    'quantity': json['quantity'],
    'legs': ((json['legs'] as Array<any>).map(CreateVaultMarketOptionStrategyPreviewResponseLegsFromJSON)),
    'marketNetCents': json['marketNetCents'],
    'netCents': json['netCents'],
    'totalCents': json['totalCents'],
    'maxProfitCents': !exists(json, 'maxProfitCents') ? undefined : json['maxProfitCents'],
    'maxLossCents': !exists(json, 'maxLossCents') ? undefined : json['maxLossCents'],
    'breakevens': json['breakevens'],
    'payoff': CreateVaultMarketOptionStrategyPreviewResponsePayoffFromJSON(json['payoff']),
    'greeks': CreateVaultMarketOptionStrategyPreviewResponseGreeksFromJSON(json['greeks']),
    'margin': CreateVaultMarketOptionStrategyPreviewResponseMarginFromJSON(json['margin']),
    'comboKey': json['comboKey'],
    'canonicalSide': json['canonicalSide'],
    'comboBook': CreateVaultMarketOptionStrategyPreviewResponseComboBookFromJSON(json['comboBook']),
    'venue': json['venue'],
    'ivLabel': json['ivLabel'],
  };
}

export function CreateVaultMarketOptionStrategyPreviewResponseToJSON(value?: CreateVaultMarketOptionStrategyPreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'underlying': CreateVaultMarketOptionStrategyPreviewResponseUnderlyingToJSON(value.underlying),
    'quantity': value.quantity,
    'legs': ((value.legs as Array<any>).map(CreateVaultMarketOptionStrategyPreviewResponseLegsToJSON)),
    'marketNetCents': value.marketNetCents,
    'netCents': value.netCents,
    'totalCents': value.totalCents,
    'maxProfitCents': value.maxProfitCents,
    'maxLossCents': value.maxLossCents,
    'breakevens': value.breakevens,
    'payoff': CreateVaultMarketOptionStrategyPreviewResponsePayoffToJSON(value.payoff),
    'greeks': CreateVaultMarketOptionStrategyPreviewResponseGreeksToJSON(value.greeks),
    'margin': CreateVaultMarketOptionStrategyPreviewResponseMarginToJSON(value.margin),
    'comboKey': value.comboKey,
    'canonicalSide': value.canonicalSide,
    'comboBook': CreateVaultMarketOptionStrategyPreviewResponseComboBookToJSON(value.comboBook),
    'venue': value.venue,
    'ivLabel': value.ivLabel,
  };
}

