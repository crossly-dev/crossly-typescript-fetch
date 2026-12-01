import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVaultMarketOptionStrategiesItem {
  defaultDirection: string;
  name: string;
  _long: string;
  _short: string;
  strikes: number;
  expiries: number;
  needsType: boolean;
  kind: ListBuyerVaultMarketOptionStrategiesItemKindEnum;
}

export enum ListBuyerVaultMarketOptionStrategiesItemKindEnum {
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
}

export function ListBuyerVaultMarketOptionStrategiesItemFromJSON(json: any): ListBuyerVaultMarketOptionStrategiesItem {
  return ListBuyerVaultMarketOptionStrategiesItemFromJSONTyped(json, false);
}

export function ListBuyerVaultMarketOptionStrategiesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionStrategiesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaultDirection': json['defaultDirection'],
    'name': json['name'],
    '_long': json['long'],
    '_short': json['short'],
    'strikes': json['strikes'],
    'expiries': json['expiries'],
    'needsType': json['needsType'],
    'kind': json['kind'],
  };
}

export function ListBuyerVaultMarketOptionStrategiesItemToJSON(value?: ListBuyerVaultMarketOptionStrategiesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaultDirection': value.defaultDirection,
    'name': value.name,
    'long': value._long,
    'short': value._short,
    'strikes': value.strikes,
    'expiries': value.expiries,
    'needsType': value.needsType,
    'kind': value.kind,
  };
}

