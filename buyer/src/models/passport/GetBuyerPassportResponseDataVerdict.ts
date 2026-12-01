import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPassportResponseDataVerdictChecks,
  GetBuyerPassportResponseDataVerdictChecksFromJSON,
  GetBuyerPassportResponseDataVerdictChecksFromJSONTyped,
  GetBuyerPassportResponseDataVerdictChecksToJSON,
} from './GetBuyerPassportResponseDataVerdictChecks.ts';

export interface GetBuyerPassportResponseDataVerdict {
  state: GetBuyerPassportResponseDataVerdictStateEnum;
  checks: Array<GetBuyerPassportResponseDataVerdictChecks>;
}

export enum GetBuyerPassportResponseDataVerdictStateEnum {
  Verified = 'verified',
  Revoked = 'revoked',
  Unbound = 'unbound',
  TagMismatch = 'tag_mismatch'
}

export function GetBuyerPassportResponseDataVerdictFromJSON(json: any): GetBuyerPassportResponseDataVerdict {
  return GetBuyerPassportResponseDataVerdictFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataVerdictFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataVerdict {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'checks': ((json['checks'] as Array<any>).map(GetBuyerPassportResponseDataVerdictChecksFromJSON)),
  };
}

export function GetBuyerPassportResponseDataVerdictToJSON(value?: GetBuyerPassportResponseDataVerdict | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'checks': ((value.checks as Array<any>).map(GetBuyerPassportResponseDataVerdictChecksToJSON)),
  };
}

