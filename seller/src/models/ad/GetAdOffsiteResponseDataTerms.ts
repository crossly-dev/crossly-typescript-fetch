import { exists, mapValues } from '../../runtime.ts';
export interface GetAdOffsiteResponseDataTerms {
  managementFeeBps: number;
  networks: Array<string>;
}

export function GetAdOffsiteResponseDataTermsFromJSON(json: any): GetAdOffsiteResponseDataTerms {
  return GetAdOffsiteResponseDataTermsFromJSONTyped(json, false);
}

export function GetAdOffsiteResponseDataTermsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponseDataTerms {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'managementFeeBps': json['managementFeeBps'],
    'networks': json['networks'],
  };
}

export function GetAdOffsiteResponseDataTermsToJSON(value?: GetAdOffsiteResponseDataTerms | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'managementFeeBps': value.managementFeeBps,
    'networks': value.networks,
  };
}

