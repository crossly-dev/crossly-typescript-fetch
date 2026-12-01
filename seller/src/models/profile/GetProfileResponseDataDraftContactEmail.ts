import { exists, mapValues } from '../../runtime.ts';
export interface GetProfileResponseDataDraftContactEmail {
  enabled: boolean;
  address?: string | null;
}

export function GetProfileResponseDataDraftContactEmailFromJSON(json: any): GetProfileResponseDataDraftContactEmail {
  return GetProfileResponseDataDraftContactEmailFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftContactEmailFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftContactEmail {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'address': !exists(json, 'address') ? undefined : json['address'],
  };
}

export function GetProfileResponseDataDraftContactEmailToJSON(value?: GetProfileResponseDataDraftContactEmail | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'address': value.address,
  };
}

