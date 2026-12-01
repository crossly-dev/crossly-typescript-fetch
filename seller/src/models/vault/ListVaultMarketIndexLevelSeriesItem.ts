import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGate,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON,
} from './GetVaultMarketIndexMethodologyResponseEnginesPublicationGate.ts';
import {
  ListVaultMarketIndexLevelSeriesItemOneOf1Band95,
  ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSON,
  ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSONTyped,
  ListVaultMarketIndexLevelSeriesItemOneOf1Band95ToJSON,
} from './ListVaultMarketIndexLevelSeriesItemOneOf1Band95.ts';

export interface ListVaultMarketIndexLevelSeriesItem {
  day?: string;
  value?: number;
  keysPriced?: number;
  status: string;
  methodVersion: string;
  restated: boolean;
  periodStart?: string;
  level?: number;
  logSe?: number | null;
  band95?: ListVaultMarketIndexLevelSeriesItemOneOf1Band95 | null;
  n?: GetVaultMarketIndexMethodologyResponseEnginesPublicationGate;
}

export function ListVaultMarketIndexLevelSeriesItemFromJSON(json: any): ListVaultMarketIndexLevelSeriesItem {
  return ListVaultMarketIndexLevelSeriesItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexLevelSeriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexLevelSeriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': !exists(json, 'day') ? undefined : json['day'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'keysPriced': !exists(json, 'keysPriced') ? undefined : json['keysPriced'],
    'status': json['status'],
    'methodVersion': json['methodVersion'],
    'restated': json['restated'],
    'periodStart': !exists(json, 'periodStart') ? undefined : json['periodStart'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'logSe': !exists(json, 'logSe') ? undefined : json['logSe'],
    'band95': !exists(json, 'band95') ? undefined : ListVaultMarketIndexLevelSeriesItemOneOf1Band95FromJSON(json['band95']),
    'n': !exists(json, 'n') ? undefined : GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON(json['n']),
  };
}

export function ListVaultMarketIndexLevelSeriesItemToJSON(value?: ListVaultMarketIndexLevelSeriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
    'keysPriced': value.keysPriced,
    'status': value.status,
    'methodVersion': value.methodVersion,
    'restated': value.restated,
    'periodStart': value.periodStart,
    'level': value.level,
    'logSe': value.logSe,
    'band95': ListVaultMarketIndexLevelSeriesItemOneOf1Band95ToJSON(value.band95),
    'n': GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON(value.n),
  };
}

