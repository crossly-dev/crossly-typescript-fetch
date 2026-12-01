import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash.ts';
import {
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSON,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSONTyped,
  CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsToJSON,
} from './CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents.ts';

export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown {
  scenarioCents: number;
  floorCents: number;
  binding: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownBindingEnum;
  grossCents: number;
  netCents: number;
  components: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponents;
  byCategory: Array<{ [key: string]: any; }>;
  topKeys: Array<{ [key: string]: any; }>;
  cash: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCash;
  hedges: Array<{ [key: string]: any; }>;
  unmarkedKeys: Array<string>;
  equityBasis: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownEquityBasisEnum;
}

export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownBindingEnum {
  Floor = 'floor',
  Scenarios = 'scenarios'
}/**
*/
export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownEquityBasisEnum {
  CustodianSplit = 'custodian_split',
  AssumedFree = 'assumed_free'
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown {
  return CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownFromJSONTyped(json, false);
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scenarioCents': json['scenarioCents'],
    'floorCents': json['floorCents'],
    'binding': json['binding'],
    'grossCents': json['grossCents'],
    'netCents': json['netCents'],
    'components': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsFromJSON(json['components']),
    'byCategory': json['byCategory'],
    'topKeys': json['topKeys'],
    'cash': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashFromJSON(json['cash']),
    'hedges': json['hedges'],
    'unmarkedKeys': json['unmarkedKeys'],
    'equityBasis': json['equityBasis'],
  };
}

export function CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scenarioCents': value.scenarioCents,
    'floorCents': value.floorCents,
    'binding': value.binding,
    'grossCents': value.grossCents,
    'netCents': value.netCents,
    'components': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownComponentsToJSON(value.components),
    'byCategory': value.byCategory,
    'topKeys': value.topKeys,
    'cash': CreateVaultMarketPortfolioMarginEnrollResponseOneOf1PreviewBreakdownCashToJSON(value.cash),
    'hedges': value.hedges,
    'unmarkedKeys': value.unmarkedKeys,
    'equityBasis': value.equityBasis,
  };
}

