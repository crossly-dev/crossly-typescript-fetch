import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorldPlaceVaultGateResponse {
  place: string;
  gate: any | null;
  owner: boolean;
  signedIn: boolean;
  allowed: boolean;
  by?: any | null;
  text: string;
  you?: any | null;
  note: any | null;
}

export function GetVaultMarketWorldPlaceVaultGateResponseFromJSON(json: any): GetVaultMarketWorldPlaceVaultGateResponse {
  return GetVaultMarketWorldPlaceVaultGateResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWorldPlaceVaultGateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldPlaceVaultGateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'place': json['place'],
    'gate': json['gate'],
    'owner': json['owner'],
    'signedIn': json['signedIn'],
    'allowed': json['allowed'],
    'by': !exists(json, 'by') ? undefined : json['by'],
    'text': json['text'],
    'you': !exists(json, 'you') ? undefined : json['you'],
    'note': json['note'],
  };
}

export function GetVaultMarketWorldPlaceVaultGateResponseToJSON(value?: GetVaultMarketWorldPlaceVaultGateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'place': value.place,
    'gate': value.gate,
    'owner': value.owner,
    'signedIn': value.signedIn,
    'allowed': value.allowed,
    'by': value.by,
    'text': value.text,
    'you': value.you,
    'note': value.note,
  };
}

