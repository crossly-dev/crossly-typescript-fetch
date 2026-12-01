import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPassportResponseDataDetails {
  maker?: string | null;
  year?: string | null;
  materials?: string | null;
  serialLast4?: string | null;
}

export function GetBuyerPassportResponseDataDetailsFromJSON(json: any): GetBuyerPassportResponseDataDetails {
  return GetBuyerPassportResponseDataDetailsFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataDetailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataDetails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maker': !exists(json, 'maker') ? undefined : json['maker'],
    'year': !exists(json, 'year') ? undefined : json['year'],
    'materials': !exists(json, 'materials') ? undefined : json['materials'],
    'serialLast4': !exists(json, 'serialLast4') ? undefined : json['serialLast4'],
  };
}

export function GetBuyerPassportResponseDataDetailsToJSON(value?: GetBuyerPassportResponseDataDetails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maker': value.maker,
    'year': value.year,
    'materials': value.materials,
    'serialLast4': value.serialLast4,
  };
}

