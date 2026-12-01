import { exists, mapValues } from '../../runtime.ts';
export interface CreatePassportDraftCaptureLinkResponseData {
  url: string;
  qrSvg: string;
  expiresAt: string;
  hardExpiresAt: string;
}

export function CreatePassportDraftCaptureLinkResponseDataFromJSON(json: any): CreatePassportDraftCaptureLinkResponseData {
  return CreatePassportDraftCaptureLinkResponseDataFromJSONTyped(json, false);
}

export function CreatePassportDraftCaptureLinkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportDraftCaptureLinkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'qrSvg': json['qrSvg'],
    'expiresAt': json['expiresAt'],
    'hardExpiresAt': json['hardExpiresAt'],
  };
}

export function CreatePassportDraftCaptureLinkResponseDataToJSON(value?: CreatePassportDraftCaptureLinkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'qrSvg': value.qrSvg,
    'expiresAt': value.expiresAt,
    'hardExpiresAt': value.hardExpiresAt,
  };
}

