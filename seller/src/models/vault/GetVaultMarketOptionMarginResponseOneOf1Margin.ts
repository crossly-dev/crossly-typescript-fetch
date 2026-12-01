import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying,
  GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSON,
  GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSONTyped,
  GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingToJSON,
} from './GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying.ts';

export interface GetVaultMarketOptionMarginResponseOneOf1Margin {
  venue: GetVaultMarketOptionMarginResponseOneOf1MarginVenueEnum;
  authoritative: GetVaultMarketOptionMarginResponseOneOf1MarginAuthoritativeEnum;
  requirementCents: number;
  initialCents: number;
  equityCents: number;
  cashCents?: number | null;
  optionValueCents: number;
  holdingsValueCents: number;
  partnerRequirementCents?: number | null;
  /**
   * 'unknown': the self venue's cash could not be read, so no call, liquidation or default may follow (round-14 review).
   */
  state: GetVaultMarketOptionMarginResponseOneOf1MarginStateEnum;
  excessCents: number;
  byUnderlying: Array<GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlying>;
  label: string;
}

export enum GetVaultMarketOptionMarginResponseOneOf1MarginVenueEnum {
  Self = 'self',
  Partner = 'partner'
}/**
*/
export enum GetVaultMarketOptionMarginResponseOneOf1MarginAuthoritativeEnum {
  Crossly = 'crossly',
  Partner = 'partner'
}/**
*/
export enum GetVaultMarketOptionMarginResponseOneOf1MarginStateEnum {
  Unknown = 'unknown',
  Ok = 'ok',
  Call = 'call',
  Liquidate = 'liquidate'
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginFromJSON(json: any): GetVaultMarketOptionMarginResponseOneOf1Margin {
  return GetVaultMarketOptionMarginResponseOneOf1MarginFromJSONTyped(json, false);
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionMarginResponseOneOf1Margin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': json['venue'],
    'authoritative': json['authoritative'],
    'requirementCents': json['requirementCents'],
    'initialCents': json['initialCents'],
    'equityCents': json['equityCents'],
    'cashCents': !exists(json, 'cashCents') ? undefined : json['cashCents'],
    'optionValueCents': json['optionValueCents'],
    'holdingsValueCents': json['holdingsValueCents'],
    'partnerRequirementCents': !exists(json, 'partnerRequirementCents') ? undefined : json['partnerRequirementCents'],
    'state': json['state'],
    'excessCents': json['excessCents'],
    'byUnderlying': ((json['byUnderlying'] as Array<any>).map(GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingFromJSON)),
    'label': json['label'],
  };
}

export function GetVaultMarketOptionMarginResponseOneOf1MarginToJSON(value?: GetVaultMarketOptionMarginResponseOneOf1Margin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': value.venue,
    'authoritative': value.authoritative,
    'requirementCents': value.requirementCents,
    'initialCents': value.initialCents,
    'equityCents': value.equityCents,
    'cashCents': value.cashCents,
    'optionValueCents': value.optionValueCents,
    'holdingsValueCents': value.holdingsValueCents,
    'partnerRequirementCents': value.partnerRequirementCents,
    'state': value.state,
    'excessCents': value.excessCents,
    'byUnderlying': ((value.byUnderlying as Array<any>).map(GetVaultMarketOptionMarginResponseOneOf1MarginByUnderlyingToJSON)),
    'label': value.label,
  };
}

