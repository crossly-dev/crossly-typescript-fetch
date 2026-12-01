import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingEventCheckInResponseData {
  ticketId: string;
  tier?: string | null;
  checkedInAt: string;
}

export function CreateBrandingEventCheckInResponseDataFromJSON(json: any): CreateBrandingEventCheckInResponseData {
  return CreateBrandingEventCheckInResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingEventCheckInResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCheckInResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ticketId': json['ticketId'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'checkedInAt': json['checkedInAt'],
  };
}

export function CreateBrandingEventCheckInResponseDataToJSON(value?: CreateBrandingEventCheckInResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ticketId': value.ticketId,
    'tier': value.tier,
    'checkedInAt': value.checkedInAt,
  };
}

