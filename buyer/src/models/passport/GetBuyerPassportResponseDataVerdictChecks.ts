import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataVerdictChecks {
  id: string;
  ok?: boolean | null;
}

export function GetBuyerPassportResponseDataVerdictChecksFromJSON(json: any): GetBuyerPassportResponseDataVerdictChecks {
  return GetBuyerPassportResponseDataVerdictChecksFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataVerdictChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataVerdictChecks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'ok': !exists(json, 'ok') ? undefined : json['ok'],
  };
}

export function GetBuyerPassportResponseDataVerdictChecksToJSON(value?: GetBuyerPassportResponseDataVerdictChecks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'ok': value.ok,
  };
}

