import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamPromoteResponseDataAutopilot,
  GetLiveStreamPromoteResponseDataAutopilotFromJSON,
  GetLiveStreamPromoteResponseDataAutopilotFromJSONTyped,
  GetLiveStreamPromoteResponseDataAutopilotToJSON,
} from './GetLiveStreamPromoteResponseDataAutopilot.ts';
import {
  GetLiveStreamPromoteResponseDataDefaults,
  GetLiveStreamPromoteResponseDataDefaultsFromJSON,
  GetLiveStreamPromoteResponseDataDefaultsFromJSONTyped,
  GetLiveStreamPromoteResponseDataDefaultsToJSON,
} from './GetLiveStreamPromoteResponseDataDefaults.ts';
import {
  GetLiveStreamPromoteResponseDataSent,
  GetLiveStreamPromoteResponseDataSentFromJSON,
  GetLiveStreamPromoteResponseDataSentFromJSONTyped,
  GetLiveStreamPromoteResponseDataSentToJSON,
} from './GetLiveStreamPromoteResponseDataSent.ts';
import {
  UpdateLiveStreamPromoteRequest,
  UpdateLiveStreamPromoteRequestFromJSON,
  UpdateLiveStreamPromoteRequestFromJSONTyped,
  UpdateLiveStreamPromoteRequestToJSON,
} from './UpdateLiveStreamPromoteRequest.ts';

export interface GetLiveStreamPromoteResponseData {
  showId: string;
  status: string;
  overrides: UpdateLiveStreamPromoteRequest;
  defaults: GetLiveStreamPromoteResponseDataDefaults;
  effective: GetLiveStreamPromoteResponseDataDefaults;
  emailReady: boolean;
  autopilot?: GetLiveStreamPromoteResponseDataAutopilot | null;
  /**
   * When the 15-minute reminder push is due; null once that has passed.
   */
  reminderAt?: string | null;
  sent: Array<GetLiveStreamPromoteResponseDataSent>;
}

export function GetLiveStreamPromoteResponseDataFromJSON(json: any): GetLiveStreamPromoteResponseData {
  return GetLiveStreamPromoteResponseDataFromJSONTyped(json, false);
}

export function GetLiveStreamPromoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'showId': json['showId'],
    'status': json['status'],
    'overrides': UpdateLiveStreamPromoteRequestFromJSON(json['overrides']),
    'defaults': GetLiveStreamPromoteResponseDataDefaultsFromJSON(json['defaults']),
    'effective': GetLiveStreamPromoteResponseDataDefaultsFromJSON(json['effective']),
    'emailReady': json['emailReady'],
    'autopilot': !exists(json, 'autopilot') ? undefined : GetLiveStreamPromoteResponseDataAutopilotFromJSON(json['autopilot']),
    'reminderAt': !exists(json, 'reminderAt') ? undefined : json['reminderAt'],
    'sent': ((json['sent'] as Array<any>).map(GetLiveStreamPromoteResponseDataSentFromJSON)),
  };
}

export function GetLiveStreamPromoteResponseDataToJSON(value?: GetLiveStreamPromoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'showId': value.showId,
    'status': value.status,
    'overrides': UpdateLiveStreamPromoteRequestToJSON(value.overrides),
    'defaults': GetLiveStreamPromoteResponseDataDefaultsToJSON(value.defaults),
    'effective': GetLiveStreamPromoteResponseDataDefaultsToJSON(value.effective),
    'emailReady': value.emailReady,
    'autopilot': GetLiveStreamPromoteResponseDataAutopilotToJSON(value.autopilot),
    'reminderAt': value.reminderAt,
    'sent': ((value.sent as Array<any>).map(GetLiveStreamPromoteResponseDataSentToJSON)),
  };
}

