import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketIndexMethodologyResponseDailyMinPriced,
  GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSON,
  GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseDailyMinPricedToJSON,
} from './GetVaultMarketIndexMethodologyResponseDailyMinPriced.ts';
import {
  GetVaultMarketIndexMethodologyResponseEngines,
  GetVaultMarketIndexMethodologyResponseEnginesFromJSON,
  GetVaultMarketIndexMethodologyResponseEnginesFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseEnginesToJSON,
} from './GetVaultMarketIndexMethodologyResponseEngines.ts';
import {
  GetVaultMarketIndexMethodologyResponseFamily,
  GetVaultMarketIndexMethodologyResponseFamilyFromJSON,
  GetVaultMarketIndexMethodologyResponseFamilyFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseFamilyToJSON,
} from './GetVaultMarketIndexMethodologyResponseFamily.ts';
import {
  GetVaultMarketIndexMethodologyResponseGovernance,
  GetVaultMarketIndexMethodologyResponseGovernanceFromJSON,
  GetVaultMarketIndexMethodologyResponseGovernanceFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseGovernanceToJSON,
} from './GetVaultMarketIndexMethodologyResponseGovernance.ts';
import {
  GetVaultMarketIndexMethodologyResponseKeyScreen,
  GetVaultMarketIndexMethodologyResponseKeyScreenFromJSON,
  GetVaultMarketIndexMethodologyResponseKeyScreenFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseKeyScreenToJSON,
} from './GetVaultMarketIndexMethodologyResponseKeyScreen.ts';
import {
  GetVaultMarketIndexMethodologyResponseRevisions,
  GetVaultMarketIndexMethodologyResponseRevisionsFromJSON,
  GetVaultMarketIndexMethodologyResponseRevisionsFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseRevisionsToJSON,
} from './GetVaultMarketIndexMethodologyResponseRevisions.ts';
import {
  GetVaultMarketIndexMethodologyResponseWeightings,
  GetVaultMarketIndexMethodologyResponseWeightingsFromJSON,
  GetVaultMarketIndexMethodologyResponseWeightingsFromJSONTyped,
  GetVaultMarketIndexMethodologyResponseWeightingsToJSON,
} from './GetVaultMarketIndexMethodologyResponseWeightings.ts';

export interface GetVaultMarketIndexMethodologyResponse {
  version: string;
  documentUrl: string;
  administrator: string;
  inputs: string;
  weightings: GetVaultMarketIndexMethodologyResponseWeightings;
  family: GetVaultMarketIndexMethodologyResponseFamily;
  keyScreen: GetVaultMarketIndexMethodologyResponseKeyScreen;
  engines: GetVaultMarketIndexMethodologyResponseEngines;
  dailyMinPriced: GetVaultMarketIndexMethodologyResponseDailyMinPriced;
  revisions: GetVaultMarketIndexMethodologyResponseRevisions;
  calendar: string;
  governance: GetVaultMarketIndexMethodologyResponseGovernance;
  limitations: string;
}

export function GetVaultMarketIndexMethodologyResponseFromJSON(json: any): GetVaultMarketIndexMethodologyResponse {
  return GetVaultMarketIndexMethodologyResponseFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'documentUrl': json['documentUrl'],
    'administrator': json['administrator'],
    'inputs': json['inputs'],
    'weightings': GetVaultMarketIndexMethodologyResponseWeightingsFromJSON(json['weightings']),
    'family': GetVaultMarketIndexMethodologyResponseFamilyFromJSON(json['family']),
    'keyScreen': GetVaultMarketIndexMethodologyResponseKeyScreenFromJSON(json['keyScreen']),
    'engines': GetVaultMarketIndexMethodologyResponseEnginesFromJSON(json['engines']),
    'dailyMinPriced': GetVaultMarketIndexMethodologyResponseDailyMinPricedFromJSON(json['dailyMinPriced']),
    'revisions': GetVaultMarketIndexMethodologyResponseRevisionsFromJSON(json['revisions']),
    'calendar': json['calendar'],
    'governance': GetVaultMarketIndexMethodologyResponseGovernanceFromJSON(json['governance']),
    'limitations': json['limitations'],
  };
}

export function GetVaultMarketIndexMethodologyResponseToJSON(value?: GetVaultMarketIndexMethodologyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'documentUrl': value.documentUrl,
    'administrator': value.administrator,
    'inputs': value.inputs,
    'weightings': GetVaultMarketIndexMethodologyResponseWeightingsToJSON(value.weightings),
    'family': GetVaultMarketIndexMethodologyResponseFamilyToJSON(value.family),
    'keyScreen': GetVaultMarketIndexMethodologyResponseKeyScreenToJSON(value.keyScreen),
    'engines': GetVaultMarketIndexMethodologyResponseEnginesToJSON(value.engines),
    'dailyMinPriced': GetVaultMarketIndexMethodologyResponseDailyMinPricedToJSON(value.dailyMinPriced),
    'revisions': GetVaultMarketIndexMethodologyResponseRevisionsToJSON(value.revisions),
    'calendar': value.calendar,
    'governance': GetVaultMarketIndexMethodologyResponseGovernanceToJSON(value.governance),
    'limitations': value.limitations,
  };
}

