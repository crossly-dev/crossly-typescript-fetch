import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCreatorDashboardResponseCodes,
  GetVaultMarketCreatorDashboardResponseCodesFromJSON,
  GetVaultMarketCreatorDashboardResponseCodesFromJSONTyped,
  GetVaultMarketCreatorDashboardResponseCodesToJSON,
} from './GetVaultMarketCreatorDashboardResponseCodes.ts';
import {
  GetVaultMarketCreatorDashboardResponseEarnings,
  GetVaultMarketCreatorDashboardResponseEarningsFromJSON,
  GetVaultMarketCreatorDashboardResponseEarningsFromJSONTyped,
  GetVaultMarketCreatorDashboardResponseEarningsToJSON,
} from './GetVaultMarketCreatorDashboardResponseEarnings.ts';
import {
  GetVaultMarketCreatorDashboardResponseRecent,
  GetVaultMarketCreatorDashboardResponseRecentFromJSON,
  GetVaultMarketCreatorDashboardResponseRecentFromJSONTyped,
  GetVaultMarketCreatorDashboardResponseRecentToJSON,
} from './GetVaultMarketCreatorDashboardResponseRecent.ts';
import {
  GetVaultMarketCreatorProgrammeResponse,
  GetVaultMarketCreatorProgrammeResponseFromJSON,
  GetVaultMarketCreatorProgrammeResponseFromJSONTyped,
  GetVaultMarketCreatorProgrammeResponseToJSON,
} from './GetVaultMarketCreatorProgrammeResponse.ts';

export interface GetVaultMarketCreatorDashboardResponse {
  joined: boolean;
  joinedAt: string;
  acceptedVersion: string;
  programme: GetVaultMarketCreatorProgrammeResponse;
  codes: Array<GetVaultMarketCreatorDashboardResponseCodes>;
  earnings: GetVaultMarketCreatorDashboardResponseEarnings;
  recent: Array<GetVaultMarketCreatorDashboardResponseRecent>;
}

export function GetVaultMarketCreatorDashboardResponseFromJSON(json: any): GetVaultMarketCreatorDashboardResponse {
  return GetVaultMarketCreatorDashboardResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCreatorDashboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreatorDashboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'joined': json['joined'],
    'joinedAt': json['joinedAt'],
    'acceptedVersion': json['acceptedVersion'],
    'programme': GetVaultMarketCreatorProgrammeResponseFromJSON(json['programme']),
    'codes': ((json['codes'] as Array<any>).map(GetVaultMarketCreatorDashboardResponseCodesFromJSON)),
    'earnings': GetVaultMarketCreatorDashboardResponseEarningsFromJSON(json['earnings']),
    'recent': ((json['recent'] as Array<any>).map(GetVaultMarketCreatorDashboardResponseRecentFromJSON)),
  };
}

export function GetVaultMarketCreatorDashboardResponseToJSON(value?: GetVaultMarketCreatorDashboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'joined': value.joined,
    'joinedAt': value.joinedAt,
    'acceptedVersion': value.acceptedVersion,
    'programme': GetVaultMarketCreatorProgrammeResponseToJSON(value.programme),
    'codes': ((value.codes as Array<any>).map(GetVaultMarketCreatorDashboardResponseCodesToJSON)),
    'earnings': GetVaultMarketCreatorDashboardResponseEarningsToJSON(value.earnings),
    'recent': ((value.recent as Array<any>).map(GetVaultMarketCreatorDashboardResponseRecentToJSON)),
  };
}

