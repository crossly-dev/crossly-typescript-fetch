import { exists, mapValues } from '../../runtime.ts';
export interface GetPassportResponseDataScans {
  day: string;
  nfc: number;
  qr: number;
}

export function GetPassportResponseDataScansFromJSON(json: any): GetPassportResponseDataScans {
  return GetPassportResponseDataScansFromJSONTyped(json, false);
}

export function GetPassportResponseDataScansFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponseDataScans {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'nfc': json['nfc'],
    'qr': json['qr'],
  };
}

export function GetPassportResponseDataScansToJSON(value?: GetPassportResponseDataScans | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'nfc': value.nfc,
    'qr': value.qr,
  };
}

