import { exists, mapValues } from '../../runtime.ts';
export interface GetHubSetupResponseDataSteps {
  /**
   * Stable within the section (`catalog`, `campaign`, `connect`).
   */
  id: string;
  label: string;
  done: boolean;
  /**
   * The web page that completes it (a Hub or Settings path).
   */
  href: string;
}

export function GetHubSetupResponseDataStepsFromJSON(json: any): GetHubSetupResponseDataSteps {
  return GetHubSetupResponseDataStepsFromJSONTyped(json, false);
}

export function GetHubSetupResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubSetupResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'done': json['done'],
    'href': json['href'],
  };
}

export function GetHubSetupResponseDataStepsToJSON(value?: GetHubSetupResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'done': value.done,
    'href': value.href,
  };
}

