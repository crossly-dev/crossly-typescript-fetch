import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareInvestorResponseInvestor,
  GetVaultMarketShareInvestorResponseInvestorFromJSON,
  GetVaultMarketShareInvestorResponseInvestorFromJSONTyped,
  GetVaultMarketShareInvestorResponseInvestorToJSON,
} from './GetVaultMarketShareInvestorResponseInvestor.ts';

export interface GetVaultMarketShareInvestorResponse {
  venue: GetVaultMarketShareInvestorResponseVenueEnum;
  live: boolean;
  missing: Array<string>;
  termsVersion?: string | null;
  investor?: GetVaultMarketShareInvestorResponseInvestor | null;
  regANote: string;
}

export enum GetVaultMarketShareInvestorResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetVaultMarketShareInvestorResponseFromJSON(json: any): GetVaultMarketShareInvestorResponse {
  return GetVaultMarketShareInvestorResponseFromJSONTyped(json, false);
}

export function GetVaultMarketShareInvestorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareInvestorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'venue': json['venue'],
    'live': json['live'],
    'missing': json['missing'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'investor': !exists(json, 'investor') ? undefined : GetVaultMarketShareInvestorResponseInvestorFromJSON(json['investor']),
    'regANote': json['regANote'],
  };
}

export function GetVaultMarketShareInvestorResponseToJSON(value?: GetVaultMarketShareInvestorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'venue': value.venue,
    'live': value.live,
    'missing': value.missing,
    'termsVersion': value.termsVersion,
    'investor': GetVaultMarketShareInvestorResponseInvestorToJSON(value.investor),
    'regANote': value.regANote,
  };
}

