import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareMeResponseVenue,
  GetVaultMarketShareMeResponseVenueFromJSON,
  GetVaultMarketShareMeResponseVenueFromJSONTyped,
  GetVaultMarketShareMeResponseVenueToJSON,
} from './GetVaultMarketShareMeResponseVenue.ts';
import {
  GetVaultMarketShareResponseRules,
  GetVaultMarketShareResponseRulesFromJSON,
  GetVaultMarketShareResponseRulesFromJSONTyped,
  GetVaultMarketShareResponseRulesToJSON,
} from './GetVaultMarketShareResponseRules.ts';
import {
  ListVaultMarketShareSeriesItemRights,
  ListVaultMarketShareSeriesItemRightsFromJSON,
  ListVaultMarketShareSeriesItemRightsFromJSONTyped,
  ListVaultMarketShareSeriesItemRightsToJSON,
} from './ListVaultMarketShareSeriesItemRights.ts';

export interface GetVaultMarketShareResponse {
  venue: GetVaultMarketShareMeResponseVenue;
  rules: GetVaultMarketShareResponseRules;
  rights: ListVaultMarketShareSeriesItemRights;
  note: string;
}

export function GetVaultMarketShareResponseFromJSON(json: any): GetVaultMarketShareResponse {
  return GetVaultMarketShareResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': GetVaultMarketShareMeResponseVenueFromJSON(json['venue']),
    'rules': GetVaultMarketShareResponseRulesFromJSON(json['rules']),
    'rights': ListVaultMarketShareSeriesItemRightsFromJSON(json['rights']),
    'note': json['note'],
  };
}

export function GetVaultMarketShareResponseToJSON(value?: GetVaultMarketShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': GetVaultMarketShareMeResponseVenueToJSON(value.venue),
    'rules': GetVaultMarketShareResponseRulesToJSON(value.rules),
    'rights': ListVaultMarketShareSeriesItemRightsToJSON(value.rights),
    'note': value.note,
  };
}

