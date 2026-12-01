import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileResponseDataDraftContactEmail,
  GetProfileResponseDataDraftContactEmailFromJSON,
  GetProfileResponseDataDraftContactEmailFromJSONTyped,
  GetProfileResponseDataDraftContactEmailToJSON,
} from './GetProfileResponseDataDraftContactEmail.ts';

export interface GetProfileResponseDataDraftContact {
  messageButton: boolean;
  email: GetProfileResponseDataDraftContactEmail;
}

export function GetProfileResponseDataDraftContactFromJSON(json: any): GetProfileResponseDataDraftContact {
  return GetProfileResponseDataDraftContactFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftContactFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftContact {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'messageButton': json['messageButton'],
    'email': GetProfileResponseDataDraftContactEmailFromJSON(json['email']),
  };
}

export function GetProfileResponseDataDraftContactToJSON(value?: GetProfileResponseDataDraftContact | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'messageButton': value.messageButton,
    'email': GetProfileResponseDataDraftContactEmailToJSON(value.email),
  };
}

