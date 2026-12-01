import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketOptionQuoteResponseOneOf1Greeks,
  CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSON,
  CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSONTyped,
  CreateVaultMarketOptionQuoteResponseOneOf1GreeksToJSON,
} from './CreateVaultMarketOptionQuoteResponseOneOf1Greeks.ts';
import {
  CreateVaultMarketOptionQuoteResponseOneOf1Payoff,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSONTyped,
  CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON,
} from './CreateVaultMarketOptionQuoteResponseOneOf1Payoff.ts';
import {
  CreateVaultMarketOptionQuoteResponseOneOfContract,
  CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON,
  CreateVaultMarketOptionQuoteResponseOneOfContractFromJSONTyped,
  CreateVaultMarketOptionQuoteResponseOneOfContractToJSON,
} from './CreateVaultMarketOptionQuoteResponseOneOfContract.ts';

export interface CreateVaultMarketOptionQuoteResponse {
  ok: boolean;
  problem?: string | null;
  message?: string | null;
  contract: CreateVaultMarketOptionQuoteResponseOneOfContract;
  spotCents?: number | null;
  rate: number;
  years: number;
  refVol: number;
  side?: CreateVaultMarketOptionQuoteResponseSideEnum;
  qtyMilli?: number;
  priceCents?: number | null;
  iv?: number | null;
  theoCents?: number;
  premiumCents?: number | null;
  feeCents?: number;
  greeks?: CreateVaultMarketOptionQuoteResponseOneOf1Greeks;
  payoff?: CreateVaultMarketOptionQuoteResponseOneOf1Payoff | null;
  venue?: CreateVaultMarketOptionQuoteResponseVenueEnum;
  ivLabel?: string;
}

export enum CreateVaultMarketOptionQuoteResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionQuoteResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function CreateVaultMarketOptionQuoteResponseFromJSON(json: any): CreateVaultMarketOptionQuoteResponse {
  return CreateVaultMarketOptionQuoteResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketOptionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'problem': !exists(json, 'problem') ? undefined : json['problem'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'contract': CreateVaultMarketOptionQuoteResponseOneOfContractFromJSON(json['contract']),
    'spotCents': !exists(json, 'spotCents') ? undefined : json['spotCents'],
    'rate': json['rate'],
    'years': json['years'],
    'refVol': json['refVol'],
    'side': !exists(json, 'side') ? undefined : json['side'],
    'qtyMilli': !exists(json, 'qtyMilli') ? undefined : json['qtyMilli'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'theoCents': !exists(json, 'theoCents') ? undefined : json['theoCents'],
    'premiumCents': !exists(json, 'premiumCents') ? undefined : json['premiumCents'],
    'feeCents': !exists(json, 'feeCents') ? undefined : json['feeCents'],
    'greeks': !exists(json, 'greeks') ? undefined : CreateVaultMarketOptionQuoteResponseOneOf1GreeksFromJSON(json['greeks']),
    'payoff': !exists(json, 'payoff') ? undefined : CreateVaultMarketOptionQuoteResponseOneOf1PayoffFromJSON(json['payoff']),
    'venue': !exists(json, 'venue') ? undefined : json['venue'],
    'ivLabel': !exists(json, 'ivLabel') ? undefined : json['ivLabel'],
  };
}

export function CreateVaultMarketOptionQuoteResponseToJSON(value?: CreateVaultMarketOptionQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'problem': value.problem,
    'message': value.message,
    'contract': CreateVaultMarketOptionQuoteResponseOneOfContractToJSON(value.contract),
    'spotCents': value.spotCents,
    'rate': value.rate,
    'years': value.years,
    'refVol': value.refVol,
    'side': value.side,
    'qtyMilli': value.qtyMilli,
    'priceCents': value.priceCents,
    'iv': value.iv,
    'theoCents': value.theoCents,
    'premiumCents': value.premiumCents,
    'feeCents': value.feeCents,
    'greeks': CreateVaultMarketOptionQuoteResponseOneOf1GreeksToJSON(value.greeks),
    'payoff': CreateVaultMarketOptionQuoteResponseOneOf1PayoffToJSON(value.payoff),
    'venue': value.venue,
    'ivLabel': value.ivLabel,
  };
}

