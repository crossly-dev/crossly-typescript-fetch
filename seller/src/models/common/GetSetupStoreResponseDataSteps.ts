import { exists, mapValues } from '../../runtime.ts';
export interface GetSetupStoreResponseDataSteps {
  id: GetSetupStoreResponseDataStepsIdEnum;
  label: string;
  hint: string;
  href: string;
  optional: boolean;
  /**
   * What the store's live state says.
   */
  done: boolean;
  /**
   * The seller hid it (store_setup_dismissals). A dismissed step counts as handled.
   */
  dismissed: boolean;
}

export enum GetSetupStoreResponseDataStepsIdEnum {
  Email = 'email',
  Desktop = 'desktop',
  Marketplace = 'marketplace',
  Plan = 'plan',
  Extension = 'extension',
  Policies = 'policies',
  DetectedEvents = 'detected-events',
  ShipFrom = 'ship-from',
  Teammate = 'teammate'
}

export function GetSetupStoreResponseDataStepsFromJSON(json: any): GetSetupStoreResponseDataSteps {
  return GetSetupStoreResponseDataStepsFromJSONTyped(json, false);
}

export function GetSetupStoreResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSetupStoreResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'hint': json['hint'],
    'href': json['href'],
    'optional': json['optional'],
    'done': json['done'],
    'dismissed': json['dismissed'],
  };
}

export function GetSetupStoreResponseDataStepsToJSON(value?: GetSetupStoreResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'hint': value.hint,
    'href': value.href,
    'optional': value.optional,
    'done': value.done,
    'dismissed': value.dismissed,
  };
}

