import { exists, mapValues } from '../../runtime.ts';
export interface GetHubCapabilityResponseDataInvoiceAdvance {
  live: boolean;
}

export function GetHubCapabilityResponseDataInvoiceAdvanceFromJSON(json: any): GetHubCapabilityResponseDataInvoiceAdvance {
  return GetHubCapabilityResponseDataInvoiceAdvanceFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataInvoiceAdvanceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataInvoiceAdvance {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
  };
}

export function GetHubCapabilityResponseDataInvoiceAdvanceToJSON(value?: GetHubCapabilityResponseDataInvoiceAdvance | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
  };
}

