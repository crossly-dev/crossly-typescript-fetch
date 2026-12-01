import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerScanSessionResponseCapturesIdentifier {
  ns: string;
  value: string;
}

export function GetBuyerScanSessionResponseCapturesIdentifierFromJSON(json: any): GetBuyerScanSessionResponseCapturesIdentifier {
  return GetBuyerScanSessionResponseCapturesIdentifierFromJSONTyped(json, false);
}

export function GetBuyerScanSessionResponseCapturesIdentifierFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerScanSessionResponseCapturesIdentifier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ns': json['ns'],
    'value': json['value'],
  };
}

export function GetBuyerScanSessionResponseCapturesIdentifierToJSON(value?: GetBuyerScanSessionResponseCapturesIdentifier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ns': value.ns,
    'value': value.value,
  };
}

